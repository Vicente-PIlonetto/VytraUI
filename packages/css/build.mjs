// Junta tokens + componentes em dist/vytra.css (um único arquivo para usar em qualquer lugar).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const tokens = readFileSync(resolve(here, "../tokens/vytra-tokens.css"), "utf8");
const components = readFileSync(resolve(here, "src/components.css"), "utf8");
mkdirSync(resolve(here, "dist"), { recursive: true });
writeFileSync(resolve(here, "dist/vytra.css"), `${tokens}\n${components}`);
writeFileSync(resolve(here, "dist/components.css"), components);
console.log("@vytra/css: dist/vytra.css gerado.");
