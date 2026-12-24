const KIT = process.env.KIT ?? '${TREE}/kit', OUT = process.env.OUT || '/tmp/shots';
const { open } = await import(KIT + '/drive/open.mjs');
await open(OUT);
