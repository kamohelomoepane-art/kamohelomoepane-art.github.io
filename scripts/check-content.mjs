// Runs before every build. Stops the build if content breaks the honesty and privacy rules.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const rules = [
  { re: /\u2014/, msg: 'Em dash found. Use a comma, colon or full stop instead.' },
  { re: /Motlatsi/i, msg: 'The first name "Motlatsi" must not appear on the site.' },
  { re: /FNB/i, msg: 'FNB App Academy must not be mentioned until you confirm it.' },
  { re: /Mathematics/i, msg: 'Matric Mathematics must not appear.' },
  { re: /National Senior Certificate|Castle Bridge|\bNSC\b|0003165252085|225006723|16 March 2000/i, msg: 'No NSC, ID number, student number or birth date may appear on the site.' },
  { re: /AWS Certified/i, msg: 'Never claim an AWS certification you do not hold.' },
  { re: /\bpercent|\b\d{1,3}\s?%/i, msg: 'No skill percentages or bars.', contentOnly: true },
];

const files = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(md|yaml|yml|json|astro)$/.test(f)) files.push(p);
  }
})('src');

let bad = 0;
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  for (const { re, msg, contentOnly } of rules) {
    if (contentOnly && !/\/content\//.test(file)) continue;
    if (re.test(text)) { console.error(`CONTENT CHECK FAILED in ${file}: ${msg}`); bad++; }
  }
  // Rule 3: "CCNA" must never stand alone in content files without the disclaimer nearby.
  if (/\/content\//.test(file) && /CCNA/.test(text) && !/not the professional Cisco CCNA|Not the professional Cisco CCNA|Professional Cisco CCNA|professional Cisco CCNA|Cisco Networking Academy|CCNA [123]/.test(text)) {
    console.error(`CONTENT CHECK FAILED in ${file}: "CCNA" appears without the required Cisco wording.`); bad++;
  }
}
if (bad) process.exit(1);
console.log(`Content check passed (${files.length} files).`);
