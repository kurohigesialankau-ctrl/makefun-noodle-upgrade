// One Instant Noodle Pack, One Genius Upgrade
// Writes one original text, in exactly one sentence, under 200 characters,
// to /output/entry.txt. Deterministic: no clock, no randomness, no network,
// no model calls. Batas 1-199 karakter / satu kalimat adalah asumsi format
// umum program/v1; user harus cek sebelum submit manual.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "One instant noodle pack, one genius upgrade: crush the noodles, skip the soup, and turn dinner into crunchy nachos.";
// Revision 1: validate the text before writing it — 1 to 199 characters,
// exactly one sentence, no trailing whitespace — so a bad edit fails
// loudly here instead of failing the gate on the server.
if (TEXT.length < 1 || TEXT.length > 180) {
  throw new Error(`text must be 1-180 characters, got ${TEXT.length}`);
}
if ((TEXT.match(/\./g) || []).length !== 1 || TEXT !== TEXT.trim()) {
  throw new Error("text must be exactly one trimmed sentence");
}


mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
console.log(TEXT);
