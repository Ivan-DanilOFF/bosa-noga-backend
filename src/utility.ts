import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(dirname(fileURLToPath(import.meta.url)));
const readFileByName = (name: string) =>
  readFileSync(join(currentDir, "data", name), "utf8");
export { currentDir, readFileByName };
