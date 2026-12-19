// Cross-platform syntax check: runs `node --check` on every backend source file.
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const roots = ['src', 'scripts', 'test'].map((d) => path.join(__dirname, '..', d));
const files = [];
const walk = (dir) => {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.js')) files.push(full);
  }
};
roots.forEach(walk);

let failed = 0;
for (const file of files) {
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
  } catch (err) {
    failed += 1;
    console.error(`FAIL ${path.relative(process.cwd(), file)}\n${err.stderr}`);
  }
}
console.log(`${files.length - failed}/${files.length} files passed syntax check.`);
process.exit(failed ? 1 : 0);
