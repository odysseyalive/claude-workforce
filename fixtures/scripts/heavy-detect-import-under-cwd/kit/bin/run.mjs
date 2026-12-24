import path from 'node:path';
const { boot } = await import(path.join(process.cwd(), 'harness', 'boot.mjs'));
await boot();
