export async function drive({ steps, out }) {
  const { launch } = await import(new URL('./launch.mjs', import.meta.url));
  const page = await launch(9333);
  for (const s of steps) await page.step(s, out);
}
