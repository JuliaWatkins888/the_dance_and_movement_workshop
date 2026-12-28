import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Reads KEY=value pairs from the repo's gitignored .env without adding a dotenv dependency.
// A variable already set in the shell wins, so a one-off override never needs a file.
export const loadEnv = (path = resolve(import.meta.dirname, '../../.env')) => {
  const fromFile = Object.fromEntries(
    readFileSync(path, 'utf8')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#') && line.includes('='))
      .map((line) => {
        const index = line.indexOf('=');
        return [line.slice(0, index).trim(), line.slice(index + 1).trim().replace(/^(['"])(.*)\1$/, '$2')];
      }),
  );
  return { ...fromFile, ...process.env };
};

export const requireVar = (env, name) => {
  const value = env[name];
  if (!value) throw new Error(`${name} is not set (looked in the shell and the repo's .env)`);
  return value;
};
