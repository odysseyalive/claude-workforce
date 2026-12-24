const { start } = await import('${TREE}/lib/driver/session.mjs');
await start(Number(process.argv[3]));
