import { run } from './page.mjs';
const HERE = new URL('../', import.meta.url).pathname;
const { tidy } = await import(HERE + 'tools/gone/tidy.mjs').catch(() => ({ tidy: () => {} }));
await import(HERE + 'node_modules/fake-driver/start.mjs').catch(() => {});
const plan = await run(`const P = await import('/src/world/plan.js'); return P.summary();`);
tidy(plan);
