import { spawn } from 'node:child_process';
export async function drive(name) {
  const p = spawn('chromium', ['--headless=new', '--remote-debugging-port=9333', 'about:blank']);
  return name;
}
