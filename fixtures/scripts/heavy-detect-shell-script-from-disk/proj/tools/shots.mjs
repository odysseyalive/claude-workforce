import { spawn } from 'node:child_process';
const [plan = 'a.json'] = process.argv.slice(2);
spawn('google-chrome', ['--headless=new', '--remote-debugging-port=9555', plan]);
