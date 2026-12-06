import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 2027 rationing sent the Aldi queue round the car park, two eggs each, and a dad said: 'We're trading toast for milk now, kids.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
