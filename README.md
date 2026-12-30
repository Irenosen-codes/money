# money

A TypeScript package for converting between Nigerian naira and kobo and formatting amounts as naira.

## Functions

- `toKobo` converts naira to kobo.
- `toNaira` converts kobo to naira.
- `formatNaira` converts kobo to a naira string with the ₦ symbol, comma separators, and two decimal places.

The package re-exports these functions from `src/index.ts`.

## Usage

```ts
import { formatNaira, toKobo, toNaira } from "money";

console.log(formatNaira(250075)); // ₦2,500.75
console.log(toKobo(2500.75)); // 250075
console.log(toNaira(250075)); // 2500.75
```
