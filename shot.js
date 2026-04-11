const puppeteer = require('puppeteer');
const { URL } = require('url');

async function fetchSite(targetUrl) {
  let browser = null;
  try {
    const parsedUrl = new URL(targetUrl);

    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      throw new Error('Invalid protocol');
    }

    const hostname = parsedUrl.hostname.toLowerCase();
    if (['localhost', '127.0.0.1', '0.0.0.0'].includes(hostname) || hostname.includes('internal')) {
      throw new Error('Access denied');
    }

    browser = await puppeteer.launch({
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu'
      ],

      executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || '/usr/bin/google-chrome'
    });

    const page = await browser.newPage();
    
    await page.setDefaultNavigationTimeout(20000);
    await page.setViewport({ width: 1280, height: 720 });

    await page.goto(targetUrl, { waitUntil: 'networkidle2' });

    const imageBuffer = await page.screenshot({ type: 'png' });
    
    await page.close();
    console.info(`スクリーンショットを撮影しました：${targetUrl}`)
    return imageBuffer;

  } catch (error) {
    console.error('エラーが発生しました：', error.message);
    return null;
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

module.exports = { fetchSite };