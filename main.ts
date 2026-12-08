// Bold 2027 prediction entry, one crypto and AI line.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const line = 'In 2027 your AI agent will hold the wallet, negotiate the fees, and fire you as its approver — crypto\'s killer app is a machine with a budget.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
