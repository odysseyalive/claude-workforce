const ROOT = '${TREE}/lib';
const { start } = await import(`${ROOT}/driver/session.mjs`);
await start(5536);
