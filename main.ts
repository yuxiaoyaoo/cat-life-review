import { mkdirSync, writeFileSync, chmodSync } from 'node:fs';

const entry = `Three stars. The career is a rectangle he stares at for money, the money buys kibble I would not touch, and the last relationship ended over a closed window - but the lap is warm, so I allow it.`;

if (entry.length > 199) throw new Error(`entry is ${entry.length} characters, limit 199`);

mkdirSync('/output', { recursive: true, mode: 0o755 });
writeFileSync('/output/entry.txt', entry, { encoding: 'utf8', mode: 0o644 });
chmodSync('/output/entry.txt', 0o644);

console.log(entry);
