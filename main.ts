import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const pitch = 'Investors, LunchGuard eats your sandwich before thieves can. 200 sold. 0 stolen lunches. 200 hungry owners. We need this round: the lunchbox is demanding a bigger cut.';

if ([...pitch].length > 200) {
  throw new Error('Pitch must be 200 characters or fewer.');
}

// Write exactly one pitch line to entry.txt in the output directory.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), pitch, 'utf8');
