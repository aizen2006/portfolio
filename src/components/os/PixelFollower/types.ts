// Shared types for the pixel companion (oneko-style sprites).

export type AnimName =
  | "idle"
  | "up"
  | "down"
  | "left"
  | "right"
  | "upleft"
  | "upright"
  | "downleft"
  | "downright"
  | "unique" // scratch-self one-shot
  | "tired"
  | "sleeping"
  | "alert";

/** Source rectangle on the sprite sheet, in sheet pixels. */
export type FrameRect = { x: number; y: number; w: number; h: number };

export type AnimDef = {
  frames: FrameRect[];
  fps: number;
  loop: boolean;
};

export type CharacterDef = {
  key: string;
  name: string;
  /** Sheet URL (256×128, 8×4 grid of 32×32 frames). */
  src: string;
  /** Optional canvas filter applied to the sheet once at load (recolors). */
  recolor?: string;
  /** Rendered height on screen, px — keep an integer multiple of 32. */
  renderH: number;
  anims: Record<AnimName, AnimDef>;
};

export type Vec2 = { x: number; y: number };
