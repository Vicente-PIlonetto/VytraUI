// Copia o CSS final e os tokens para docs/assets, que é o que o GitHub Pages publica.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dest = resolve(root, "docs/assets");
mkdirSync(dest, { recursive: true });
copyFileSync(resolve(root, "packages/css/dist/vytra.css"), resolve(dest, "vytra.css"));
copyFileSync(resolve(root, "tokens/vytra.tokens.json"), resolve(dest, "vytra.tokens.json"));
console.log("docs/assets atualizado (vytra.css e vytra.tokens.json).");
