import assert from "node:assert/strict";
import { overlapAddMonoChunks, validateAudioSampleRate } from "../engine.js";

const chunks = [
  { start: 0, data: Float32Array.from([1, 2, 3, 4]), validLength: 4 },
  { start: 2, data: Float32Array.from([3, 4, 5, 0]), validLength: 3 }
];

assert.deepEqual(
  Array.from(overlapAddMonoChunks(chunks, 5, 2)),
  [1, 2, 3, 4, 5]
);

assert.throws(
  () => overlapAddMonoChunks([{ start: 0, data: Float32Array.from([1]), validLength: 2 }], 1, 1),
  /validLength/
);

console.log("long-audio reconstruction contract tests passed");

assert.equal(validateAudioSampleRate(44100), 44100);
assert.throws(() => validateAudioSampleRate(0), /sample rate/);
assert.throws(() => validateAudioSampleRate(44100.5), /sample rate/);

console.log("sample-rate validation tests passed");
