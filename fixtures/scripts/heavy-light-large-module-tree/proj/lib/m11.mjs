import './m11/deep.mjs';
// Works in Chrome, Firefox and WebKit; headless mode is a caller's choice.
export const isChrome = () => typeof navigator !== 'undefined' &&
  navigator.userAgent.includes('Chrome');
export const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/120.0 Safari/537.36';
export const NOTE = 'run puppeteer or playwright yourself for a browser';
