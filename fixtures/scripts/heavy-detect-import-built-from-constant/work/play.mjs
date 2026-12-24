const ROOT = '${TREE}/lib', MODE = 'steps';
const { start } = await import(ROOT + '/driver/session.mjs');
await start(5536);
