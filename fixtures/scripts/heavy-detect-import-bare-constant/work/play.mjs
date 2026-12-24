const DEV = process.env.DEV ?? '/srv/dev', TOOLS = '${TREE}/tools/drive.mjs', PORT = Number(process.env.PORT ?? 3000);
const { drive } = await import(TOOLS);
await drive(PORT, DEV);
