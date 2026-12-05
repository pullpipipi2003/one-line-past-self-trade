import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(
  `${out}/entry.txt`,
  'Cancel that 2:29 PM order for 0DTE SPY 410 puts—you\'re right about the hike, Powell says "good afternoon" anyway, SPY rips $8 straight up, and your $6,400 rent money hits $11 by 2:33.'
);
