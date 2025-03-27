import assert from 'node:assert';
import { convert } from '../src/lib.js';
(async () => {
  const v = await convert(100, 'USD', 'EUR');
  assert(v > 0 && v < 200);
  console.log('ok');
})();
