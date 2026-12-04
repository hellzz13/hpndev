import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import prettier from "prettier";

// A adoção é incremental: arquivos tocados passam a obedecer ao formatter.
const mode = process.argv.includes("--write") ? "--write" : "--check";
const base = process.env.FORMAT_BASE || "HEAD";
const changed = execFileSync(
  "git",
  ["diff", "--name-only", "--diff-filter=ACMR", "-z", base, "--"],
  { encoding: "utf8" },
);
const untracked = execFileSync(
  "git",
  ["ls-files", "--others", "--exclude-standard", "-z"],
  { encoding: "utf8" },
);
const candidates = [...new Set((changed + untracked).split("\0"))].filter(
  (file) => file && existsSync(file),
);
const files = [];
for (const file of candidates) {
  const info = await prettier.getFileInfo(file, {
    ignorePath: ".prettierignore",
  });
  const canFormat = !info.ignored && info.inferredParser !== null;
  if (canFormat) files.push(file);
}
if (files.length > 0) {
  execFileSync(
    process.execPath,
    ["node_modules/prettier/bin/prettier.cjs", mode, "--", ...files],
    { stdio: "inherit" },
  );
} else {
  console.log("Nenhum arquivo alterado para formatar.");
}
