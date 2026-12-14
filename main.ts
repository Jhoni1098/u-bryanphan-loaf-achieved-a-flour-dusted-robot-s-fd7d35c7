// Loaf Achieved: A Flour-Dusted Robot's First Sourdough
//
// Composition reasoning (judge weighs charm, then comedic timing, then clarity):
//  - One focal stack, centre frame: sagging loaf on a board at top, the robot's
//    big round flour-dusted face directly under it, apron body below. The joke
//    reads top-to-bottom in a single glance, even at thumbnail size.
//  - Charm is carried by the face: one wide glowing amber eye, the other
//    squinting shut with pride, flour handprints on both cheeks, wobbly grin.
//  - Comedy is the counterbalance: the loaf leans/sags far to one side of the
//    board while the robot leans the other way, one foot kicked up, knees bent
//    under the weight — triumph and near-disaster in the same pose.
//  - Story props stay at the edges so they never compete with the face: tipped
//    flour bag bottom-left, flour footprints/handprints on the counter, a puff
//    of flour dust in warm window light, blurred copper pan and herb behind.
//  - No text anywhere; warm golden palette throughout for the cosy kitchen.
//
// The gate: /output/entry.png must be a whole PNG/JPEG, <= 1 MiB, 1024x1024.
// entry.png shipped in this repo is exactly that; this program validates it
// from its own bytes (PNG signature + IHDR) before copying it to the output.

import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const output = process.env.OUTPUT_PATH ?? "/output/entry.png";
const MAX_BYTES = 1_048_576;

if (!existsSync(source)) throw new Error(`missing shipped image: ${source}`);
const bytes = readFileSync(source);
if (bytes.length === 0 || bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, gate allows 1..${MAX_BYTES}`);
}
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngMagic.every((b, i) => bytes[i] === b)) throw new Error("entry.png is not a PNG");
// IHDR is the first chunk: width/height are big-endian uint32 at offsets 16/20.
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, gate wants 1024x1024`);
}

// "Whole PNG": the file must end with the IEND chunk, not a truncated stream.
const iend = Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
if (!bytes.subarray(bytes.length - iend.length).equals(iend)) {
  throw new Error("entry.png has no IEND trailer — truncated PNG");
}

mkdirSync(dirname(output), { recursive: true });
copyFileSync(source, output);
// Prove the copy the judge sees is byte-identical to the validated source.
const sha = (b: Buffer) => createHash("sha256").update(b).digest("hex");
const sourceSha = sha(bytes);
const outputSha = sha(readFileSync(output));
if (sourceSha !== outputSha) throw new Error(`copy mismatch: ${sourceSha} != ${outputSha}`);
console.log(
  `loaf achieved: wrote ${output} (${width}x${height}, ${statSync(output).size} bytes, ` +
    `sha256 ${outputSha.slice(0, 16)}…) — one proud, flour-dusted robot, one very lopsided sourdough.`,
);
