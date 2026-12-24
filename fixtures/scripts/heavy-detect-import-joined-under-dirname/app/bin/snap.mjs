import path from 'node:path';
const __dirname = path.dirname(new URL(import.meta.url).pathname);
const { capture } = await import(path.join(__dirname, '..', 'lib', 'capture.mjs'));
await capture(process.argv[2] ?? 'index.html');
