import {mkdir, writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';

const output = 'migration/evidence/services/related-capabilities-light';
const viewports = [
  ['desktop', 1440, 1000],
  ['tablet', 1024, 768],
  ['mobile', 390, 844],
];

await mkdir(output, {recursive: true});
const browser = await chromium.launch({headless: true});
const results = [];
try {
  for (const [name, width, height] of viewports) {
    const context = await browser.newContext({viewport: {width, height}, reducedMotion: 'reduce'});
    await context.addInitScript(() => localStorage.setItem('lp-theme', 'light'));
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const response = await page.goto('http://127.0.0.1:3100/services/agentic-ai/', {waitUntil: 'domcontentloaded'});
    const section = page.locator('.lp-detail__related');
    await section.scrollIntoViewIfNeeded();
    const checks = await page.evaluate(() => {
      const visuals = [...document.querySelectorAll('.lp-related__visual')];
      return {
        theme: document.documentElement.dataset.theme,
        cards: document.querySelectorAll('.lp-related__card').length,
        visuals: visuals.map(element => {
          const style = getComputedStyle(element);
          return {
            ink: style.getPropertyValue('--ink').trim(),
            ink2: style.getPropertyValue('--ink-2').trim(),
            blue: style.getPropertyValue('--blue-2').trim(),
            backgroundImage: style.backgroundImage,
          };
        }),
        visionTileOpacity: getComputedStyle(document.querySelector('.lp-related__visual .sv--vision .sv-tile')).opacity,
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      };
    });
    await section.screenshot({path: `${output}/${name}.png`});
    results.push({name, status: response?.status(), checks, errors});
    await context.close();
  }
} finally {
  await browser.close();
}

const passed = results.every(({status, checks, errors}) =>
  status === 200 && checks.theme === 'light' && checks.cards === 3 &&
  checks.visuals.length === 3 &&
  checks.visuals.every(visual => visual.ink === '#f3f4f7' && visual.ink2 === '#ffffff' && visual.blue === '#2f6fe0' && !visual.backgroundImage.includes('rgb(5, 7, 12)')) &&
  Number(checks.visionTileOpacity) >= 0.28 &&
  !checks.overflow && errors.length === 0
);
const report = {checkedAt: new Date().toISOString(), passed, results};
await writeFile(`${output}/report.json`, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
if (!passed) process.exitCode = 1;
