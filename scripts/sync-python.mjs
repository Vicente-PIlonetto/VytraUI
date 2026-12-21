// Copia o CSS final (@vytra/css) para dentro do pacote Python.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dest = resolve(root, "python/src/vytra/static");
mkdirSync(dest, { recursive: true });
copyFileSync(resolve(root, "packages/css/dist/vytra.css"), resolve(dest, "vytra.css"));
console.log("python/src/vytra/static/vytra.css atualizado.");
