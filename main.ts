import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Sorry I'm late: the badge reader logged me as a visitor and made me wait for me to approve me.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
