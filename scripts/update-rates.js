#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';

const CACHE = path.join(process.cwd(), '.cache-rates.json');

// Deterministic pseudo-random tweak based on day-of-year
function daySeed(date = new Date()){
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  return Math.floor(diff / 86400000);
}

function nrand(seed){
  // xorshift-ish
  let x = seed ^ 0x6d2b79f5;
  x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
  return (x >>> 0) / 0xffffffff;
}

async function main(){
  const seed = daySeed();
  const rnd = nrand(seed);
  const base = 'USD';
  const pairs = ['EUR','GBP','JPY','CNY','AUD','CAD'];
  const baseRates = { EUR: 0.91, GBP: 0.78, JPY: 151.2, CNY: 7.28, AUD: 1.52, CAD: 1.36, USD: 1 };
  const rates = { USD: 1 };
  for (const p of pairs){
    const tweak = 1 + (rnd - 0.5) * 0.04; // +/-2%
    rates[p] = +(baseRates[p] * tweak).toFixed(4);
  }
  const payload = { base, updatedAt: new Date().toISOString(), rates };
  await fs.writeFile(CACHE, JSON.stringify(payload, null, 2));
  console.log('rates updated:', payload.updatedAt);
}

main().catch(err => { console.error(err); process.exit(1); });

