// Bitcoin Price Call: One Number, One Case — make.fun entry.
// Writes the forecast (one specific price + one case) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "Bitcoin prints $53,617 at 21:00 WIB on 5 Dec. The 11.8% flush to $52,271 was headline panic, not a leverage cascade, so the bounce stalls under the $54,000 shelf where trapped sellers wait; the Fed's 9 Dec decision caps chasers. If $52,000 breaks, the call is wrong, not early.";

if (!FORECAST || FORECAST.length > 280) {
  throw new Error("forecast must be non-empty and at most 280 characters");
}
const priceMatch = FORECAST.match(/\$\d[\d,]*/);
if (!priceMatch) {
  throw new Error("forecast must contain one specific $ price");
}
console.log(`price call: ${priceMatch[0]}`);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, FORECAST + "\n", "utf8");
console.log(`wrote ${FORECAST.length} chars to ${outDir}/entry.txt`);
