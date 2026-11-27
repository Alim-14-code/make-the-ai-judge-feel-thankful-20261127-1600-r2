import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const source = path.join(here, 'entry.txt');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outPath = path.join(outDir, 'entry.txt');

// The entry is one short thank-you for the reader: a pencil worn down to
// a stub by the end of the day. Copy it exactly, word for word.
const raw = fs.readFileSync(source, 'utf8');
const text = raw.replace(/\s+$/, '') + '\n';
const chars = [...text].length;

if (text.trim().length === 0) {
  throw new Error('entry.txt is empty');
}
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} characters, outside the 1-1000 limit`);
}
// This round's brief is short on purpose: a single image, nothing spare.
if (chars > 350) {
  throw new Error(`entry is ${chars} characters, over this round's 350-character aim`);
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, text, 'utf8');
console.log(`Wrote ${chars} characters to ${outPath}`);
console.log('Entry starts: ' + JSON.stringify(text.slice(0, 40)));
