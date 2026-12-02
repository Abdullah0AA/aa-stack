// Generates the template into a temp dir, lets Vite+ add itself the way `vp create` does, then installs and checks it.
import { execFileSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const projectDir = join(mkdtempSync(join(tmpdir(), "aa-create-")), "app");
const run = (cmd: string, args: string[], cwd?: string) =>
  execFileSync(cmd, args, { cwd, stdio: "inherit" });

run("node", ["dist/index.mjs", projectDir]);
run("vp", ["migrate", "--no-interactive", "--no-hooks", "--no-agent"], projectDir);
run("vp", ["install"], projectDir);
run("vp", ["check"], projectDir);
console.log(`\nOK: ${projectDir}`);
