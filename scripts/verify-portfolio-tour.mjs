import {mkdir, writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';

const output = 'migration/evidence/portfolio/autostart-tour';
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
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const response = await page.goto('http://127.0.0.1:3100/portfolio/', {waitUntil: 'domcontentloaded'});
    const frameElement = page.locator('[data-tour-iframe]');
    await frameElement.waitFor();
    await page.locator('.lp-tour__stage').scrollIntoViewIfNeeded();
    const frame = page.frames().find(candidate => candidate.url().includes('/35th_national_games_tour/index.html'));
    if (!frame) throw new Error(`${name}: local tour frame was not created`);
    await frame.waitForSelector('#viewer');
    await frame.waitForFunction(() => window.tour?.player?.getById('rootPlayer'), null, {timeout: 45_000});
    await frame.waitForSelector('body.linchpin-tour-ready');

    const initial = await page.evaluate(() => {
      const stage = document.querySelector('.lp-tour__stage');
      const title = document.querySelector('.lp-tour__title');
      const button = document.querySelector('[data-tour-audio]');
      const frameNode = document.querySelector('[data-tour-iframe]');
      const rect = stage.getBoundingClientRect();
      return {
        stage: {width: rect.width, height: rect.height},
        viewport: {width: innerWidth, height: innerHeight},
        iframeSrc: frameNode.getAttribute('src'),
        heading: title.textContent.trim(),
        headingFontStyle: getComputedStyle(title).fontStyle,
        soundLabel: button.textContent.trim(),
        soundPressed: button.getAttribute('aria-pressed'),
        launchButtons: document.querySelectorAll('[data-tour-launch]').length,
        featureCards: document.querySelectorAll('.lp-feature').length,
        horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      };
    });
    await page.waitForTimeout(750);
    await page.locator('.lp-tour__stage').screenshot({path: `${output}/${name}.png`});
    const tourInitial = await frame.evaluate(() => {
      const root = window.tour.player.getById('rootPlayer');
      const contextMenu = new MouseEvent('contextmenu', {bubbles: true, cancelable: true});
      document.querySelector('#viewer').dispatchEvent(contextMenu);
      return {
        muted: Boolean(root.get('mute')),
        downloadEnabled: Boolean(root.get('downloadEnabled')),
        downloadTextMatches: (document.body.innerText.match(/download tour/gi) || []).length,
        publisherBrandingMatches: (document.body.innerText.match(/3d\s?vista|academic|created\s+(by|with)/gi) || []).length,
        contextMenuBlocked: contextMenu.defaultPrevented,
        viewerChildren: document.querySelector('#viewer').childElementCount,
        canvases: document.querySelectorAll('canvas').length,
      };
    });

    await page.locator('[data-tour-audio]').click();
    await frame.waitForFunction(() => window.tour.player.getById('rootPlayer').get('mute') === true);
    const muted = await page.evaluate(() => ({
      label: document.querySelector('[data-tour-audio-label]').textContent.trim(),
      pressed: document.querySelector('[data-tour-audio]').getAttribute('aria-pressed'),
    }));
    await page.locator('[data-tour-audio]').click();
    await frame.waitForFunction(() => window.tour.player.getById('rootPlayer').get('mute') === false);
    const unmuted = await page.evaluate(() => ({
      label: document.querySelector('[data-tour-audio-label]').textContent.trim(),
      pressed: document.querySelector('[data-tour-audio]').getAttribute('aria-pressed'),
    }));

    results.push({name, status: response?.status(), initial, tourInitial, muted, unmuted, errors});
    await context.close();
  }
} finally {
  await browser.close();
}

const passed = results.every(result =>
  result.status === 200 &&
  result.initial.iframeSrc === '/35th_national_games_tour/index.html' &&
  result.initial.heading === 'Large-Scale Public Sector Virtual Tour' &&
  result.initial.headingFontStyle === 'normal' &&
  result.initial.soundLabel === 'Sound on' &&
  result.initial.soundPressed === 'false' &&
  result.initial.launchButtons === 0 &&
  result.initial.featureCards === 0 &&
  !result.initial.horizontalOverflow &&
  Math.abs(result.initial.stage.width - result.initial.viewport.width) < 2 &&
  Math.abs(result.initial.stage.height - result.initial.viewport.height) < 2 &&
  result.tourInitial.muted === false &&
  result.tourInitial.downloadEnabled === false &&
  result.tourInitial.downloadTextMatches === 0 &&
  result.tourInitial.publisherBrandingMatches === 0 &&
  result.tourInitial.contextMenuBlocked === true &&
  result.tourInitial.viewerChildren > 0 &&
  result.muted.label === 'Sound off' && result.muted.pressed === 'true' &&
  result.unmuted.label === 'Sound on' && result.unmuted.pressed === 'false' &&
  result.errors.length === 0
);

const report = {checkedAt: new Date().toISOString(), passed, results};
await writeFile(`${output}/report.json`, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
if (!passed) process.exitCode = 1;
