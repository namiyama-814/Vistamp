const puppeteer = require('puppeteer');

 async function fetchSite(URL) {
  try {
    const browser = await puppeteer.launch({
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox'
      ],
      executablePath: '/usr/bin/chromium'
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });

    await page.goto(URL, { waitUntil: 'networkidle2' });
    console.log(`${URL}にアクセス中`);

    const imageBuffer = await page.screenshot({ fullPage: false });
    console.log('撮影を完了しました');
    await browser.close();

    return imageBuffer;
  } catch (error) {
    console.error('エラーが発生しました:', error);
  }
}

module.exports = { fetchSite };