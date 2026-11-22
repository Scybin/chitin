'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const repoRoot = path.resolve(__dirname, '..');
const sourceDir = path.join(repoRoot, 'ergogen', 'v2', 'build', 'cases');
const outputDir = path.join(repoRoot, '3d', 'v2');

// Eight original case/plate models plus four V2 detachable covers.
const models = [
  'bottom_case_L',
  'bottom_case_R',
  'switchplate_case',
  'switchplate_case_tb',
  'top_case_L',
  'top_case_R',
  'top_case_tb_L',
  'top_case_tb_R',
  'cover_case_L',
  'cover_case_R',
  'cover_case_tb_L',
  'cover_case_tb_R',
];

const missing = models.filter((name) => !fs.existsSync(path.join(sourceDir, `${name}.jscad`)));
if (missing.length > 0) {
  console.error(`Missing V2 JSCAD file(s) in ${sourceDir}:`);
  for (const name of missing) console.error(`  - ${name}.jscad`);
  console.error('Run npm run ergogen:v2 first (or npm run build:v2 to do both).');
  process.exit(1);
}

fs.mkdirSync(outputDir, { recursive: true });
console.log(`Converting ${models.length} Chitin V2 models into ${outputDir}\n`);

for (let index = 0; index < models.length; index++) {
  const name = models[index];
  const source = path.join(sourceDir, `${name}.jscad`);
  const destination = path.join(outputDir, `${name}.stl`);
  console.log(`[${index + 1}/${models.length}] ${name}.stl`);

  // Use the same @jscad/cli@1 conversion command as the working V1 process.
  const args = ['--yes', '@jscad/cli@1', source, '-of', 'stla', '-o', destination];
  const result = spawnSync(process.platform === 'win32' ? 'npx.cmd' : 'npx', args, {
    cwd: repoRoot,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });

  if (result.error) {
    console.error(`Could not launch JSCAD for ${name}: ${result.error.message}`);
    process.exit(1);
  }
  if (result.status !== 0) {
    console.error(`JSCAD failed while converting ${name}.jscad (exit code ${result.status}).`);
    process.exit(result.status || 1);
  }
  if (!fs.existsSync(destination)) {
    console.error(`JSCAD finished but did not create ${destination}`);
    process.exit(1);
  }
}

console.log(`\nCompleted: ${models.length} V2 STL files in ${outputDir}`);
