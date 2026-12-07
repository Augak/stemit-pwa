import assert from "node:assert/strict";
import { chunkMonoAudio, overlapAddMonoChunks } from "../engine.js";

const mono = Float32Array.from([1, 2, 3, 4, 5]);
const chunks = chunkMonoAudio(mono, 4, 2);

assert.equal(chunks.length, 2);
assert.equal(chunks[0].start, 0);
assert.deepEqual(Array.from(chunks[0].data), [1, 2, 3, 4]);
assert.equal(chunks[0].validLength, 4);
assert.equal(chunks[1].start, 2);
assert.deepEqual(Array.from(chunks[1].data), [3, 4, 5, 0]);
assert.equal(chunks[1].validLength, 3);

assert.deepEqual(
  Array.from(overlapAddMonoChunks(chunks, mono.length, 2)),
  Array.from(mono)
);

const averaged = overlapAddMonoChunks([
  { start: 0, data: Float32Array.from([2, 4]), validLength: 2 },
  { start: 1, data: Float32Array.from([6, 8]), validLength: 2 }
], 3, 1);
assert.deepEqual(Array.from(averaged), [2, 5, 8]);

assert.throws(() => chunkMonoAudio(mono, 0), /chunkSize/);
assert.throws(() => chunkMonoAudio(mono, 4, 5), /hopSize/);
assert.throws(() => overlapAddMonoChunks([], 3, 0), /hopSize/);

console.log("engine chunking and overlap-add tests passed");
