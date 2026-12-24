import { spawn } from 'node:child_process';
export function launch(port) {
  return spawn('chromium', ['--headless=new', '--remote-debugging-port=' + port]);
}
