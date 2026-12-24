import { createRequire } from 'node:module';
const HERE = new URL('../../../', import.meta.url).pathname, OUT = process.env.OUT ?? process.cwd();
const { drive } = await import(HERE + 'tools/world/drive.mjs'), need = createRequire(import.meta.url);
const steps = need('./steps.json');
await drive({ steps, out: OUT });
