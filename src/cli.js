#!/usr/bin/env node
import { convert } from './lib.js';
import fs from 'node:fs';
import path from 'node:path';

const [,, amountArg, from='USD', to='EUR'] = process.argv;
if (!amountArg || isNaN(Number(amountArg))) {
  console.error('Usage: cqc <amount> [FROM] [TO]');
  process.exit(1);
}
const amount = Number(amountArg);
const result = await convert(amount, from.toUpperCase(), to.toUpperCase());
console.log(result.toFixed(4));
