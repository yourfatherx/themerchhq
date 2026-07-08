import sharp from "sharp";

const SRC = "public/brand/logo-mark.png";
const OUT = "public/brand/logo-mark-white.png";

// 1. Trim the big white border so the mascot fills the frame.
// 2. Build a smooth alpha from luminance: black art -> opaque, white bg -> transparent.
// 3. Paint every kept pixel white, keep that alpha -> crisp white mark on transparent.
const alpha = await sharp(SRC)
  .trim({ background: "#ffffff", threshold: 20 })
  .greyscale()
  .negate() // black art -> white(opaque), white bg -> black(transparent)
  .toColourspace("b-w")
  .toBuffer();

const meta = await sharp(alpha).metadata();

await sharp({
  create: {
    width: meta.width,
    height: meta.height,
    channels: 3,
    background: "#ffffff",
  },
})
  .joinChannel(alpha) // attach negated luminance as the alpha channel
  .png()
  .toFile(OUT);

console.log(`OK ${OUT} ${meta.width}x${meta.height}`);
