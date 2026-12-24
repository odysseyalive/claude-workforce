import { spawn } from 'node:child_process';
const side = process.argv[2] ?? 'A';
spawn('chromium', ['--headless=new', '--remote-debugging-port=' + (side === 'A' ? 9601 : 9602)]);
