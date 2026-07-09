import type { AnimDef, AnimName, CharacterDef, FrameRect } from "./types";

/**
 * Frame clock for one character. Owns which animation plays, advances frames
 * at each animation's fps, loops loopers, and reports when a one-shot
 * (unique) finishes. Rendering is someone else's job — this only answers
 * "which source rect right now?".
 */
export class SpriteAnimator {
  private def: CharacterDef;
  private current: AnimName = "idle";
  private frame = 0;
  private clock = 0;
  private fpsScale = 1;
  private onComplete: (() => void) | null = null;

  constructor(def: CharacterDef) {
    this.def = def;
  }

  get anim(): AnimName {
    return this.current;
  }

  /** Switch animation. No-op if already playing (so walking doesn't stutter). */
  play(name: AnimName, opts?: { onComplete?: () => void; fpsScale?: number }) {
    this.fpsScale = opts?.fpsScale ?? 1;
    this.onComplete = opts?.onComplete ?? null;
    if (this.current === name) return;
    this.current = name;
    this.frame = 0;
    this.clock = 0;
  }

  /** Advance the frame clock by dt seconds. */
  update(dt: number) {
    const anim: AnimDef = this.def.anims[this.current];
    this.clock += dt;
    const frameDur = 1 / (anim.fps * this.fpsScale);
    while (this.clock >= frameDur) {
      this.clock -= frameDur;
      if (this.frame < anim.frames.length - 1) {
        this.frame += 1;
      } else if (anim.loop) {
        this.frame = 0;
      } else {
        // one-shot finished — hold last frame, notify once
        const done = this.onComplete;
        this.onComplete = null;
        done?.();
        break;
      }
    }
  }

  /** Current source rectangle on the sheet. */
  rect(): FrameRect {
    const anim = this.def.anims[this.current];
    return anim.frames[Math.min(this.frame, anim.frames.length - 1)];
  }
}
