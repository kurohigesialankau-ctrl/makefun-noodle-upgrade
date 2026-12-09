// One Instant Noodle Pack, One Genius Upgrade
// Writes one original text, in exactly one sentence, under 200 characters,
// to /output/entry.txt. Deterministic: no clock, no randomness, no network,
// no model calls. Batas 1-199 karakter / satu kalimat adalah asumsi format
// umum program/v1; user harus cek sebelum submit manual.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "One instant noodle pack, one genius upgrade: crush the noodles, skip the soup, and turn dinner into crunchy nachos.";
// Revision 2: after re-reading the gate (1-180 chars, exactly one sentence),
// the text is 115 chars and one sentence, so it passes as-is. Tightened the
// validator message so a future bad edit fails with the exact gate numbers.
if (TEXT.length < 1 || TEXT.length > 180) {
  throw new Error(`text must be 1-180 characters per gate, got ${TEXT.length}`);
}
if ((TEXT.match(/\./g) || []).length !== 1 || TEXT !== TEXT.trim()) {
  throw new Error("text must be exactly one trimmed sentence");
}


mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
console.log(TEXT);
