const HERE = new URL('../', import.meta.url).pathname;
const { table } = await import(HERE + 'lib/table.mjs');
const { fmt } = await import(new URL('./fmt.mjs', import.meta.url));
console.log(table([1, 2, 3].map(fmt)));
