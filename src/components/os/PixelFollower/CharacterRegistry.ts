import type { AnimDef, AnimName, CharacterDef, FrameRect } from "./types";

// Oneko sprite sheets: 256×128, an 8×4 grid of 32×32 cells. Every variant
// (cat, dog, recolors) shares the same layout, so one frame map serves all.
// Cell coordinates follow oneko.js's spriteSets.

const CELL = 32;
const f = (col: number, row: number): FrameRect => ({
  x: col * CELL,
  y: row * CELL,
  w: CELL,
  h: CELL,
});

const WALK_FPS = 10; // oneko's classic ~100ms cadence
const scratch = [f(5, 0), f(6, 0), f(7, 0)];

const ANIMS: Record<AnimName, AnimDef> = {
  idle: { frames: [f(3, 3)], fps: 1, loop: true },
  alert: { frames: [f(7, 3)], fps: 1, loop: true },
  tired: { frames: [f(3, 2)], fps: 1, loop: true },
  sleeping: { frames: [f(2, 0), f(2, 1)], fps: 2, loop: true },
  // scratch-self looped three times as a one-shot personality beat
  unique: { frames: [...scratch, ...scratch, ...scratch], fps: 10, loop: false },
  up: { frames: [f(1, 2), f(1, 3)], fps: WALK_FPS, loop: true },
  upright: { frames: [f(0, 2), f(0, 3)], fps: WALK_FPS, loop: true },
  right: { frames: [f(3, 0), f(3, 1)], fps: WALK_FPS, loop: true },
  downright: { frames: [f(5, 1), f(5, 2)], fps: WALK_FPS, loop: true },
  down: { frames: [f(6, 3), f(7, 2)], fps: WALK_FPS, loop: true },
  downleft: { frames: [f(5, 3), f(6, 1)], fps: WALK_FPS, loop: true },
  left: { frames: [f(4, 2), f(4, 3)], fps: WALK_FPS, loop: true },
  upleft: { frames: [f(1, 0), f(1, 1)], fps: WALK_FPS, loop: true },
};

const variant = (
  key: string,
  name: string,
  src: string,
  recolor?: string,
): CharacterDef => ({ key, name, src, recolor, renderH: 32, anims: ANIMS });

export const CHARACTERS: CharacterDef[] = [
  variant("cat", "Oneko", "/sprites/oneko-cat.gif"),
  variant("dog", "Puppy", "/sprites/oneko-dog.gif"),
  // kuroneko: the classic sheet inverted at load (white cat → black cat)
  variant("kuroneko", "Kuroneko", "/sprites/oneko-cat.gif", "invert(1)"),
];

/** One random companion per page load — stays until the next refresh. */
export function pickCharacter(): CharacterDef {
  return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
}
