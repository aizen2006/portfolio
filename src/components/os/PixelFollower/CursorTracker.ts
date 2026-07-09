import type { Vec2 } from "./types";

/**
 * Tracks the pointer: position, smoothed velocity, a predicted target
 * (position + velocity × lookahead), idle time, plus the two gesture
 * detectors — rapid circles (dizzy) and a fast dash across the screen
 * (sprint).
 */
export class CursorTracker {
  pos: Vec2 = { x: -1, y: -1 };
  velocity: Vec2 = { x: 0, y: 0 };
  predicted: Vec2 = { x: -1, y: -1 };
  /** Seconds since the pointer last moved. */
  idleFor = 0;
  /** True once the pointer has entered the page. */
  seen = false;

  private prev: Vec2 = { x: -1, y: -1 };
  private moved = false;
  private lastHeading: number | null = null;
  private spin = 0; // accumulated |Δheading|, decays — full circles ≈ 2π each
  private speed = 0;

  private static LOOKAHEAD = 0.12;

  readonly onMove = (e: PointerEvent) => {
    this.pos.x = e.clientX;
    this.pos.y = e.clientY;
    if (!this.seen) {
      this.seen = true;
      this.prev = { ...this.pos };
      this.predicted = { ...this.pos };
    }
    this.moved = true;
  };

  attach() {
    window.addEventListener("pointermove", this.onMove, { passive: true });
  }
  detach() {
    window.removeEventListener("pointermove", this.onMove);
  }

  update(dt: number) {
    if (!this.seen || dt <= 0) return;

    const dx = this.pos.x - this.prev.x;
    const dy = this.pos.y - this.prev.y;
    const instVx = dx / dt;
    const instVy = dy / dt;
    // smooth velocity so prediction doesn't jitter
    const s = Math.min(1, dt * 12);
    this.velocity.x += (instVx - this.velocity.x) * s;
    this.velocity.y += (instVy - this.velocity.y) * s;
    this.speed = Math.hypot(this.velocity.x, this.velocity.y);

    this.predicted.x = this.pos.x + this.velocity.x * CursorTracker.LOOKAHEAD;
    this.predicted.y = this.pos.y + this.velocity.y * CursorTracker.LOOKAHEAD;

    // spin detection: accumulate heading change while the cursor is moving
    if (Math.hypot(dx, dy) > 2) {
      const heading = Math.atan2(dy, dx);
      if (this.lastHeading !== null) {
        let d = heading - this.lastHeading;
        if (d > Math.PI) d -= Math.PI * 2;
        if (d < -Math.PI) d += Math.PI * 2;
        this.spin += Math.abs(d);
      }
      this.lastHeading = heading;
    }
    this.spin = Math.max(0, this.spin - dt * 6); // decay ~1 circle/sec

    this.idleFor = this.moved ? 0 : this.idleFor + dt;
    this.moved = false;
    this.prev.x = this.pos.x;
    this.prev.y = this.pos.y;
  }

  /** ~2 fast circles within the decay window. */
  isCircling(): boolean {
    return this.spin > Math.PI * 4;
  }
  resetSpin() {
    this.spin = 0;
  }

  /** A violent dash across the screen. */
  isDashing(): boolean {
    return this.speed > 2400;
  }
}
