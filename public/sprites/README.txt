Cursor companion sprite sheets (oneko format: 256x128 GIF, 8x4 grid of
32x32 frames, transparent background):

  oneko-cat.gif   - classic cat (adryd325/oneko.js, MIT)
  oneko-dog.gif   - dog variant (kyrie25/spicetify-oneko)
  (kuroneko is generated at load by inverting the cat sheet - no file)

A random pet is chosen on every page refresh. Frame map + variants live in:
  src/components/os/PixelFollower/CharacterRegistry.ts

movement-sheet.png is the old AI-generated hero sheet - unused now, safe
to delete.
