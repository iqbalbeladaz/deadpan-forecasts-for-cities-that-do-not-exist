// deadpan-forecasts-for-cities-that-do-not-exist: writes one deadpan
// weather forecast for an invented city to /output/entry.txt —
// Varnmouth, where sideways rain returns lost umbrellas to their
// original owners. Node 22, standard library only, no network,
// deterministic.
//
// Why this forecast: it reads exactly like a real broadcast line —
// "In Varnmouth, expect 14 centimetres of sideways rain by noon" is
// plain forecaster cadence with a concrete number — and then the
// absurdity arrives as a single logical consequence, not a pile of
// weirdness: gusts strong enough to return lost umbrellas to their
// original owners. One impossible weather event, one deadpan twist
// that completes a tiny story (the umbrellas were lost, the wind
// gives them back), and a city that feels real because its weather
// has paperwork-level consequences. No padding, no second joke
// competing with the first, 137 of 160 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

const TEXT =
  "In Varnmouth, expect 14 centimetres of sideways rain by noon, " +
  "with gusts strong enough to return lost umbrellas to their original owners.";

// Gate guard: the sealed scorer only judges UTF-8 text of 1 to 160
// characters, so refuse to write anything outside that window rather
// than submit an invalid entry.
if (TEXT.length < 1 || TEXT.length > 160) {
  throw new Error(`entry is ${TEXT.length} characters, outside the 1-160 gate`);
}
if (TEXT.trim() !== TEXT || /\n/.test(TEXT)) {
  throw new Error("entry must be one clean line with no surrounding whitespace");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, TEXT, "utf8");

// Read-back guard: the judge only ever sees the bytes on disk, so
// verify the file holds exactly the validated line — a partial or
// re-encoded write must fail loudly here instead of shipping a
// different entry than the one that passed the gate above.
const written = readFileSync(OUT, "utf8");
if (written !== TEXT) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the validated line");
}
