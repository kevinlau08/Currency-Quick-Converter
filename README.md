# Currency Quick Converter

Tiny CLI to convert between major currencies with a cached daily rate file.

Usage
- `cqc <amount> [FROM] [TO]` prints the converted amount.
- `npm run update:rates` refreshes the local `.cache-rates.json` with tweaked rates.

Notes
- No network access; rates are stored in a local cache.
- Designed as a small solo utility; expand pairs as needed.
