// Full mongodump of the database in MONGO_URI into a timestamped, gzipped archive.
//
//   node tools/launch/backup.mjs <outputDir>
//
// Restore (only on purpose, it overwrites): mongorestore --uri "<MONGO_URI>" --gzip --archive=<file> --drop
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadEnv, requireVar } from './env.mjs';

const target = process.argv[2];
if (!target) {
  console.error('Usage: node tools/launch/backup.mjs <outputDir>   (pick a folder outside the repo)');
  process.exit(1);
}

const env = loadEnv();
const uri = requireVar(env, 'MONGO_URI');
const outputDir = resolve(target);
mkdirSync(outputDir, { recursive: true });
const archive = resolve(outputDir, `dmw-${new Date().toISOString().replace(/[:.]/g, '-')}.archive.gz`);

const bundled = 'C:\\Program Files\\MongoDB\\Tools\\100\\bin\\mongodump.exe';
const mongodump = process.platform === 'win32' && existsSync(bundled) ? bundled : 'mongodump';

// Spawned without a shell, so the URI (with its password) never passes through shell parsing
// or lands in shell history.
const result = spawnSync(mongodump, ['--uri', uri, '--gzip', `--archive=${archive}`], { stdio: 'inherit' });
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
console.log(`Backup written: ${archive} (${(statSync(archive).size / 1024 / 1024).toFixed(1)} MB)`);
