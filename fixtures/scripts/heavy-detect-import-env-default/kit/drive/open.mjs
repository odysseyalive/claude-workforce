import { spawn } from 'node:child_process';
export function open(out) {
  return spawn('google-chrome', ['--headless=new', '--screenshot=' + out + '/page.png']);
}
