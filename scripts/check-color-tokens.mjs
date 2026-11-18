import { readdir, readFile } from "node:fs/promises";
import { extname, join, relative } from "node:path";

const projectRoot = process.cwd();
const tokenFile = "src/styles/tokens.css";
const sourceRoots = ["app", "src"];
const sourceExtensions = new Set([".css", ".ts", ".tsx"]);
const rawFunctionalColor = /#[\da-f]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\s*\(/giu;
const rawCssKeyword = /(?:color|background(?:-color)?|border(?:-[\w-]+)?|outline(?:-color)?|box-shadow|filter|fill|stroke|-webkit-tap-highlight-color)\s*:[^;{}]*(?<![-\w])(?:transparent|white|black)(?![-\w])/giu;

async function collectFiles(directory) {
  const entries = await readdir(join(projectRoot, directory), { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collectFiles(path));
    else if (sourceExtensions.has(extname(entry.name))) files.push(path);
  }

  return files;
}

const violations = [];

for (const root of sourceRoots) {
  for (const file of await collectFiles(root)) {
    if (file === tokenFile) continue;

    const source = await readFile(join(projectRoot, file), "utf8");
    const patterns = [rawFunctionalColor, ...(extname(file) === ".css" ? [rawCssKeyword] : [])];

    for (const pattern of patterns) {
      pattern.lastIndex = 0;
      for (const match of source.matchAll(pattern)) {
        const line = source.slice(0, match.index).split("\n").length;
        violations.push(`${relative(projectRoot, file)}:${line} ${match[0]}`);
      }
    }
  }
}

if (violations.length) {
  console.error("Raw colors must be declared in src/styles/tokens.css only:\n");
  console.error(violations.join("\n"));
  process.exit(1);
}

console.log("Color token check passed: no raw colors outside tokens.css.");
