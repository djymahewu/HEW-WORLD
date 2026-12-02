import { readFile } from 'node:fs/promises';

const config = JSON.parse(await readFile(new URL('../wrapper.config.json', import.meta.url), 'utf8'));

function fail(message) {
  console.error(`HEW WRAPPER config error: ${message}`);
  process.exit(1);
}

if (typeof config.appName !== 'string' || !config.appName.trim()) {
  fail('appName must be a non-empty string.');
}

if (typeof config.appId !== 'string' || !/^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z][a-zA-Z0-9_]*)+$/.test(config.appId)) {
  fail('appId must be a valid reverse-domain Android application ID.');
}

if (!Array.isArray(config.allowedOrigins)) {
  fail('allowedOrigins must be an array of exact HTTPS origins.');
}

const allowed = new Set();
for (const value of config.allowedOrigins) {
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    fail(`Invalid allowed origin: ${value}`);
  }
  if (parsed.protocol !== 'https:' || parsed.origin !== value || parsed.username || parsed.password) {
    fail(`Allowed origin must be an exact HTTPS origin without a path: ${value}`);
  }
  if (allowed.has(parsed.origin)) fail(`Duplicate allowed origin: ${value}`);
  allowed.add(parsed.origin);
}

if (typeof config.startUrl !== 'string') {
  fail('startUrl must be a string (use an empty string for an unconfigured template).');
}

if (config.startUrl.trim()) {
  let target;
  try {
    target = new URL(config.startUrl);
  } catch {
    fail('startUrl must be a valid absolute URL.');
  }
  if (target.protocol !== 'https:' || target.username || target.password) {
    fail('startUrl must use HTTPS and must not contain embedded credentials.');
  }
  if (!allowed.has(target.origin)) {
    fail(`startUrl origin ${target.origin} is not present in allowedOrigins.`);
  }
}

console.log(`HEW WRAPPER configuration valid: ${config.appName} (${config.appId})`);
if (!config.startUrl.trim()) {
  console.log('No product URL configured yet. This is expected for the reusable template.');
}
