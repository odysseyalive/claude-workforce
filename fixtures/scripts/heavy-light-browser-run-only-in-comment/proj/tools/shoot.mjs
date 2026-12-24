import { spawn } from 'node:child_process';
spawn('chromium', ['--headless=new', '--screenshot']);
