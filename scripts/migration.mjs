import { execFileSync } from 'node:child_process';

const [command, ...rest] = process.argv.slice(2);
const supportedCommands = new Set(['generate', 'create']);

if (!supportedCommands.has(command)) {
  console.error(
    'Usage: node scripts/migration.mjs <generate|create> [Name] [flags]',
  );
  process.exit(1);
}

const flags = [];
let nameArg;

for (const arg of rest) {
  if (arg.startsWith('-')) {
    flags.push(arg);
  } else if (!nameArg) {
    nameArg = arg;
  } else {
    flags.push(arg);
  }
}

const migrationName = nameArg || 'Migration';
const targetPath =
  migrationName.includes('/') || migrationName.includes('\\')
    ? migrationName
    : `src/database/migrations/${migrationName}`;

const cliArgs = [
  '--env-file-if-exists=.env',
  './node_modules/typeorm/cli.js',
  `migration:${command}`,
  '--esm',
  ...(command === 'generate' ? ['-d', 'dist/database/data-source.js'] : []),
  ...flags,
  targetPath,
];

try {
  execFileSync(process.execPath, cliArgs, { stdio: 'inherit' });
} catch (error) {
  const exitCode =
    error && typeof error === 'object' && 'status' in error && typeof error.status === 'number'
      ? error.status
      : 1;
  process.exit(exitCode);
}
