import fs from 'node:fs/promises';
import path from 'node:path';
const CACHE = path.join(process.cwd(), '.cache-rates.json');
const DEFAULT_RATES = { base: 'USD', updatedAt: null, rates: { EUR: 0.91, GBP: 0.78, JPY: 151.2, CNY: 7.28, USD: 1 } };
export async function loadRates() {
  try {
    const raw = await fs.readFile(CACHE, 'utf8');
    return JSON.parse(raw);
  } catch {
    return DEFAULT_RATES;
  }
}
export async function saveRates(data){
  try { await fs.writeFile(CACHE, JSON.stringify(data, null, 2)); } catch {}
}
export async function convert(amount, from, to){
  const data = await loadRates();
  const { base, rates } = data;
  if (!rates[from] || !rates[to]) throw new Error('Unsupported currency');
  const inBase = amount / rates[from];
  return inBase * rates[to];
}

export function listCurrencies(rates){
  return Object.keys(rates).sort();
}
