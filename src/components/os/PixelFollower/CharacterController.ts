import { gsap } from "@/lib/gsap";
import type { AnimName, CharacterDef, Vec2 } from "./types";
import { SpriteAnimator } from "./SpriteAnimator";
import { CursorTracker } from "./CursorTracker";
import { PhysicsEngine } from "./PhysicsEngine";

type State = "spawning" | "follow" | "unique" | "dizzy";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  kind: "dust" | "heart";
};

const WALK_SPEED_MIN = 14; // below this the character is "stationary"
const ARRIVE_DIST = 10; // remaining distance that counts as arrived
const TURN_BLEND = 0.1; // s of idle inserted on a hard direction flip
const ALERT_TIME = 0.35; // "!" beat when woken from a doze
const DIZZY_TIME = 1.2;
const SPRINT_TIME = 1.5;
const UNIQUE_MIN = 6;
const UNIQUE_MAX = 10;
const TIRED_AT = 12; // s of idle before dozing off
const SLEEP_AT = 13;
const PET_RADIUS = 30; // clicks this close to the pet count as petting
const CLICK_OFFSET = 8; // walk right up to an investigated click point
const CLICK_TIMEOUT = 6; // give up on a click point after this long

// tiny pixel heart (each cell drawn 2×2 px)
const HEART: string[] = [".X.X.", "XXXXX", ".XXX.", "..X.."];

// 8-way facing, indexed by atan2 sector (0 = east, counting clockwise).
const SECTORS: AnimName[] = [
  "right", "downright", "down", "downleft", "left", "upleft", "up", "upright",
];
const OPPOSITE: Partial<Record<AnimName, AnimName>> = {
  left: "right", right: "left", up: "down", down: "up",
  upleft: "downright", downright: "upleft", upright: "downleft", downleft: "upright",
};

/**
 * The companion's brain + renderer. GSAP's ticker drives movement physics;
 * the SpriteAnimator runs its own frame clock; this class decides state
 * (follow / idle / scratch / doze / dizzy), 8-way facing, particles and
 * shadow — and draws crisp 1× oneko frames to one fixed canvas.
 */
export class CharacterController {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private sheet: HTMLImageElement | HTMLCanvasElement;
  private def: CharacterDef;

  private animator: SpriteAnimator;
  private tracker = new CursorTracker();
  private physics: PhysicsEngine;

  private state: State = "spawning";
  private facing: AnimName = "down";
  private turnUntil = 0;
  private alertUntil = 0;
  private stateClock = 0;
  private idleClock = 0;
  private nextUniqueIn = randBetween(UNIQUE_MIN, UNIQUE_MAX);
  private sprintUntil = 0;
  private clickTarget: Vec2 | null = null;
  private clickExpires = 0;
  private particles: Particle[] = [];
  private particleClock = 0;
  private now = 0;

  private tick = (_t: number, deltaMs: number) => this.update(Math.min(deltaMs / 1000, 0.05));
  private onResize = () => this.resize();
  private onVisibility = () => {
    if (document.hidden) gsap.ticker.remove(this.tick);
    else gsap.ticker.add(this.tick);
  };
  private onPointerDown = (e: PointerEvent) => {
    if (this.state === "spawning") return;
    const p = this.physics.pos;
    const onPet =
      Math.hypot(e.clientX - p.x, e.clientY - (p.y - this.def.renderH / 2)) < PET_RADIUS;
    if (onPet) {
      // petting: hearts + a happy scratch, stay put
      this.clickTarget = null;
      this.spawnHearts();
      if (this.state !== "unique") this.startUnique();
    } else {
      // "go check that out": the click point overrides the cursor as target
      this.clickTarget = { x: e.clientX, y: e.clientY };
      this.clickExpires = this.now + CLICK_TIMEOUT;
      this.alertUntil = this.now + 0.25;
      if (this.state === "unique" || this.state === "dizzy") this.setState("follow");
    }
  };

  constructor(
    canvas: HTMLCanvasElement,
    sheet: HTMLImageElement | HTMLCanvasElement,
    def: CharacterDef,
  ) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d")!;
    this.sheet = sheet;
    this.def = def;
    this.animator = new SpriteAnimator(def);

    // Spawn near the bottom-right; never under the cursor.
    const spawn: Vec2 = { x: window.innerWidth - 110, y: window.innerHeight - 110 };
    this.physics = new PhysicsEngine(spawn);
    this.animator.play("idle");
  }

  start() {
    this.resize();
    this.tracker.attach();
    window.addEventListener("resize", this.onResize);
    window.addEventListener("pointerdown", this.onPointerDown);
    document.addEventListener("visibilitychange", this.onVisibility);
    gsap.ticker.add(this.tick);
  }

  stop() {
    gsap.ticker.remove(this.tick);
    this.tracker.detach();
    window.removeEventListener("resize", this.onResize);
    window.removeEventListener("pointerdown", this.onPointerDown);
    document.removeEventListener("visibilitychange", this.onVisibility);
  }

  /** Reduced motion: park bottom-right and draw a single idle frame. */
  drawStatic() {
    this.resize();
    this.draw();
  }

  private resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(window.innerWidth * dpr);
    this.canvas.height = Math.floor(window.innerHeight * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.imageSmoothingEnabled = false; // resets with canvas size
    this.physics.clamp(window.innerWidth, window.innerHeight);
  }

  // ------------------------------------------------------------- state loop

  private update(dt: number) {
    this.now += dt;
    this.stateClock += dt;
    this.tracker.update(dt);

    if (this.tracker.isDashing()) this.sprintUntil = this.now + SPRINT_TIME;
    const sprinting = this.now < this.sprintUntil;

    switch (this.state) {
      case "spawning":
        if (this.stateClock >= 0.5 && this.tracker.seen) this.setState("follow");
        break;

      case "follow": {
        // an investigated click point expires on arrival or timeout
        if (this.clickTarget) {
          const arrived = this.physics.remaining(this.clickTarget, CLICK_OFFSET) < ARRIVE_DIST;
          if ((arrived && this.physics.speed < WALK_SPEED_MIN) || this.now > this.clickExpires) {
            this.clickTarget = null;
          }
        }
        this.physics.update(dt, this.target(), sprinting, this.targetOffset());
        const moving =
          this.physics.speed > WALK_SPEED_MIN ||
          this.physics.remaining(this.target(), this.targetOffset()) > ARRIVE_DIST;

        if (moving) {
          // woken mid-doze? startle first, then chase
          if (this.isDozing() && this.now >= this.alertUntil) {
            this.alertUntil = this.now + ALERT_TIME;
          }
          this.idleClock = 0;
          if (this.now < this.alertUntil) this.animator.play("alert");
          else this.updateFacing(sprinting);

          if (this.tracker.isCircling()) {
            this.tracker.resetSpin();
            this.setState("dizzy");
          }
        } else {
          this.idleClock += dt;
          if (this.idleClock >= SLEEP_AT) {
            this.animator.play("sleeping");
          } else if (this.idleClock >= TIRED_AT) {
            this.animator.play("tired");
          } else {
            this.animator.play("idle");
            if (this.idleClock > 2) {
              this.nextUniqueIn -= dt;
              if (this.nextUniqueIn <= 0) this.startUnique();
            }
          }
        }
        break;
      }

      case "unique":
        // Scratching interrupts idle only — the cursor taking off cancels it.
        if (this.tracker.idleFor < 0.15 && this.physics.remaining(this.target()) > 80) {
          this.setState("follow");
        }
        break;

      case "dizzy": {
        // spin through all eight facings — reads as a dizzy whirl
        this.animator.play(SECTORS[Math.floor(this.stateClock / 0.09) % SECTORS.length]);
        if (this.stateClock >= DIZZY_TIME) this.setState("follow");
        break;
      }
    }

    this.animator.update(dt);
    this.updateParticles(dt, sprinting);
    this.draw();
  }

  private target(): Vec2 {
    if (this.clickTarget) return this.clickTarget;
    return this.tracker.seen ? this.tracker.predicted : this.physics.pos;
  }

  /** Walk right up to click points; keep the chase distance from the cursor. */
  private targetOffset(): number | undefined {
    return this.clickTarget ? CLICK_OFFSET : undefined;
  }

  private isDozing(): boolean {
    return this.animator.anim === "sleeping" || this.animator.anim === "tired";
  }

  private setState(next: State) {
    this.state = next;
    this.stateClock = 0;
    if (next === "follow") this.idleClock = 0;
    if (next !== "unique") this.nextUniqueIn = randBetween(UNIQUE_MIN, UNIQUE_MAX);
  }

  private startUnique() {
    this.setState("unique");
    this.nextUniqueIn = randBetween(UNIQUE_MIN, UNIQUE_MAX);
    this.animator.play("unique", {
      onComplete: () => {
        this.animator.play("idle");
        this.setState("follow");
      },
    });
  }

  /** Face the chase direction (8-way, from the vector to the target so
   *  facing never flickers on spring overshoot); blend hard flips through
   *  a beat of idle. */
  private updateFacing(sprinting: boolean) {
    const t = this.target();
    const dx = t.x - this.physics.pos.x;
    const dy = t.y - this.physics.pos.y;
    const sector =
      (Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + SECTORS.length) % SECTORS.length;
    const desired = SECTORS[sector];

    if (desired !== this.facing && OPPOSITE[this.facing] === desired && this.turnUntil <= this.now) {
      this.turnUntil = this.now + TURN_BLEND;
      this.facing = desired;
    }
    if (this.now < this.turnUntil) {
      this.animator.play("idle");
      return;
    }
    this.facing = desired;
    this.animator.play(desired, { fpsScale: sprinting ? 1.5 : 1 });
  }

  private spawnHearts() {
    const p = this.physics.pos;
    for (let i = 0; i < 4; i++) {
      this.particles.push({
        x: p.x + randBetween(-12, 12),
        y: p.y - this.def.renderH - randBetween(0, 6),
        vx: randBetween(-6, 6),
        vy: -randBetween(18, 34),
        age: 0,
        life: randBetween(0.7, 1.1),
        kind: "heart",
      });
    }
  }

  // ------------------------------------------------------------- rendering

  private updateParticles(dt: number, sprinting: boolean) {
    const running = this.physics.speed > 70;
    this.particleClock += dt;
    const every = sprinting ? 0.055 : 0.09;
    if (running && this.particleClock >= every) {
      this.particleClock = 0;
      const p = this.physics.pos;
      this.particles.push({
        x: p.x + randBetween(-4, 4),
        y: p.y - randBetween(0, 2),
        vx: -this.physics.velocity.x * 0.08 + randBetween(-8, 8),
        vy: -randBetween(4, 16),
        age: 0,
        life: randBetween(0.25, 0.45),
        kind: "dust",
      });
    }
    for (const p of this.particles) {
      p.age += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    this.particles = this.particles.filter((p) => p.age < p.life);
  }

  private draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const r = this.animator.rect();
    // integer scale keeps 1×/2× pixel art perfectly crisp
    const scale = Math.max(1, Math.round(this.def.renderH / r.h));
    const dw = r.w * scale;
    const dh = r.h * scale;
    const { x, y } = this.physics.pos;

    // ink flips with the theme so dust/shadow stay visible in dark mode
    const ink = document.documentElement.classList.contains("dark")
      ? "#d4d4d4"
      : "#23201a";

    // particles: dust motes + pixel hearts
    for (const p of this.particles) {
      const fade = 1 - p.age / p.life;
      if (p.kind === "dust") {
        ctx.globalAlpha = 0.2 * fade;
        ctx.fillStyle = ink;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), 2, 2);
      } else {
        ctx.globalAlpha = Math.min(1, fade * 1.4);
        ctx.fillStyle = "#d8442e";
        const px = Math.round(p.x);
        const py = Math.round(p.y);
        HEART.forEach((row, ry) => {
          for (let rx = 0; rx < row.length; rx++) {
            if (row[rx] === "X") ctx.fillRect(px + rx * 2, py + ry * 2, 2, 2);
          }
        });
      }
    }
    ctx.globalAlpha = 1;

    // shadow
    ctx.globalAlpha = 0.12;
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.ellipse(x, y + 1, dw * 0.3, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.drawImage(
      this.sheet,
      r.x, r.y, r.w, r.h,
      Math.round(x - dw / 2), Math.round(y - dh), dw, dh,
    );
  }
}

function randBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}
