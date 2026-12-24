// Draws docs/img/og.png, docs/img/icon-48.png and docs/apple-touch-icon.png with the browser that ships in gstack.
const { readFileSync } = require('node:fs');
const { homedir } = require('node:os');
const { join } = require('node:path');
const { chromium } = require(join(homedir(), '.claude/skills/gstack/node_modules/playwright'));
const docs = join(import.meta.dir, '../docs');
const icon = readFileSync(join(docs, 'img/icon.svg'), 'utf8');
const square = icon.replace('rx="11"', 'rx="0"');
const og = `<style>body{margin:0;width:1200px;height:630px;background:#bfe0ff;color:#0d2a4d;font-family:system-ui,-apple-system,sans-serif;box-sizing:border-box;padding:76px 84px;display:flex;flex-direction:column;justify-content:flex-end;position:relative;overflow:hidden}
i{position:absolute;right:110px;top:84px;width:150px;height:150px;border-radius:50%;background:#ff6b4a}h1{margin:0;font-size:150px;line-height:.94;letter-spacing:-.04em;font-weight:760}p{margin:34px 0 0;font-size:34px}</style>
<i></i><h1>Tanya<br>Rabushka</h1><p>tanyarabushka.com</p>`;
const browser = await chromium.launch({ channel: 'chromium', headless: true });
const draw = async (html, width, height, file, omitBackground = false) => {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(html);
  await page.screenshot({ path: join(docs, file), omitBackground });
};
await draw(og, 1200, 630, 'img/og.png');
await draw(`<style>body{margin:0}svg{display:block}</style>${icon}`, 48, 48, 'img/icon-48.png', true);
await draw(`<style>body{margin:0}svg{display:block}</style>${square}`, 180, 180, 'apple-touch-icon.png');
await browser.close();
