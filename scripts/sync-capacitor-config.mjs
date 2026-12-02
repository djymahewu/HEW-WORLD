import { readFile, writeFile } from 'node:fs/promises';

const product = JSON.parse(await readFile(new URL('../wrapper.config.json', import.meta.url), 'utf8'));
const capacitorPath = new URL('../capacitor.config.json', import.meta.url);
const capacitor = JSON.parse(await readFile(capacitorPath, 'utf8'));

const hosts = (product.allowedOrigins || []).map((origin) => new URL(origin).host);
capacitor.appId = product.appId;
capacitor.appName = product.appName;
capacitor.server = {
  ...(capacitor.server || {}),
  androidScheme: 'https',
  allowNavigation: [...new Set(hosts)]
};

await writeFile(capacitorPath, JSON.stringify(capacitor, null, 2) + '\n');
console.log('Synchronized Capacitor identity and exact navigation allowlist.');
