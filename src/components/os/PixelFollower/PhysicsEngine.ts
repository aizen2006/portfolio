import type { Vec2 } from "./types";

/**
 * Spring-driven locomotion. The character accelerates toward a stand point
 * offset back from the target (so it chases, never sits under the cursor),
 * with damping for weight and a speed cap that rises when it's left far
 * behind — fast catch-up, never a teleport.
 */
export class PhysicsEngine {
  pos: Vec2;
  velocity: Vec2 = { x: 0, y: 0 };
  /** Smoothed |acceleration| — used for squash & stretch. */
  accelMag = 0;

  private static STIFFNESS = 10; // spring pull — lazy, ambling chase
  private static DAMPING = 6; // weight
  private static BASE_MAX = 110; // px/s — close to classic oneko's pace
  private static CATCHUP_MAX = 260; // px/s when far behind
  private static SPRINT_MAX = 380; // px/s during sprint easter egg
  private static OFFSET = 60; // default stand-off distance from the target

  constructor(spawn: Vec2) {
    this.pos = { ...spawn };
  }

  get speed(): number {
    return Math.hypot(this.velocity.x, this.velocity.y);
  }

  /** Distance from the stand point (not the raw target). */
  remaining(target: Vec2, offset = PhysicsEngine.OFFSET): number {
    return Math.max(0, Math.hypot(target.x - this.pos.x, target.y - this.pos.y) - offset);
  }

  update(dt: number, target: Vec2, sprinting: boolean, offset = PhysicsEngine.OFFSET) {
    const dx = target.x - this.pos.x;
    const dy = target.y - this.pos.y;
    const dist = Math.hypot(dx, dy);

    // stand point: `offset` px short of the target, along the approach line
    let tx = target.x;
    let ty = target.y;
    if (dist > 0.001) {
      const back = Math.min(offset, dist);
      tx -= (dx / dist) * back;
      ty -= (dy / dist) * back;
    }

    const ax = (tx - this.pos.x) * PhysicsEngine.STIFFNESS - this.velocity.x * PhysicsEngine.DAMPING;
    const ay = (ty - this.pos.y) * PhysicsEngine.STIFFNESS - this.velocity.y * PhysicsEngine.DAMPING;
    this.accelMag += (Math.hypot(ax, ay) - this.accelMag) * Math.min(1, dt * 8);

    this.velocity.x += ax * dt;
    this.velocity.y += ay * dt;

    // speed cap: base, raised when far behind, raised more when sprinting
    const far = Math.min(1, Math.max(0, (dist - 260) / 600));
    let max = PhysicsEngine.BASE_MAX + (PhysicsEngine.CATCHUP_MAX - PhysicsEngine.BASE_MAX) * far;
    if (sprinting) max = PhysicsEngine.SPRINT_MAX;
    const sp = this.speed;
    if (sp > max) {
      this.velocity.x = (this.velocity.x / sp) * max;
      this.velocity.y = (this.velocity.y / sp) * max;
    }

    this.pos.x += this.velocity.x * dt;
    this.pos.y += this.velocity.y * dt;
  }

  /** Keep the character on screen when the viewport shrinks. */
  clamp(w: number, h: number, margin = 24) {
    this.pos.x = Math.min(Math.max(this.pos.x, margin), w - margin);
    this.pos.y = Math.min(Math.max(this.pos.y, margin), h - margin);
  }
}
