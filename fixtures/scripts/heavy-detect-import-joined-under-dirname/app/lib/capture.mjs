import { spawn } from 'node:child_process';
export function capture(page) {
  return spawn('chromium', ['--headless', '--screenshot', page]);
}
