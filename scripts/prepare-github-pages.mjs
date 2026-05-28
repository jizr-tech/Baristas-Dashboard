import { existsSync, cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const publishDir = join(root, "gh-pages-dist");
const candidates = [".output/public", "dist/client", "dist"].map((dir) => join(root, dir));

function isStaticOutput(dir) {
  return (
    existsSync(join(dir, "_shell.html")) ||
    existsSync(join(dir, "index.html")) ||
    existsSync(join(dir, "assets"))
  );
}

const sourceDir = candidates.find(isStaticOutput);

if (!sourceDir) {
  console.error(
    `Could not find a static build output. Checked: ${candidates
      .map((dir) => relative(root, dir))
      .join(", ")}`,
  );
  process.exit(1);
}

rmSync(publishDir, { recursive: true, force: true });
mkdirSync(publishDir, { recursive: true });
cpSync(sourceDir, publishDir, { recursive: true });

const shellPath = join(publishDir, "_shell.html");
const indexPath = join(publishDir, "index.html");
const fallbackPath = join(publishDir, "404.html");

if (existsSync(shellPath)) {
  cpSync(shellPath, indexPath);
  cpSync(shellPath, fallbackPath);
} else if (existsSync(indexPath)) {
  cpSync(indexPath, fallbackPath);
} else {
  console.error(`Static output is missing both index.html and _shell.html in ${sourceDir}`);
  process.exit(1);
}

writeFileSync(join(publishDir, ".nojekyll"), "");

console.log(`Prepared GitHub Pages artifact from ${relative(root, sourceDir)}.`);
