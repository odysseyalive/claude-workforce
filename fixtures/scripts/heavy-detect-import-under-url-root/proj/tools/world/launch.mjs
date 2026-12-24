import { spawn } from 'node:child_process';
export async function launch(port) {
  const proc = spawn('google-chrome', ['--headless=new', '--remote-debugging-port=' + port]);
  return { proc, step: async () => {} };
}
