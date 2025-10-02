const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  const requests = [];

  // ดัก request ที่ยิงไปยัง /login
  page.on('request', req => {
    if (req.url().includes('/login')) {
      requests.push({
        url: req.url(),
        method: req.method(),
        postData: req.postData()
      });
    }
  });

  // 👉 ใช้ URL Vercel แทน localhost
  await page.goto('https://robot-lab-five.vercel.app/');

  // รอ selector ของช่อง email
  await page.waitForSelector('#loginEmail');
  await page.fill('#loginEmail', 'chatupat.a@gkumail.com');

  // รอ selector ของช่อง password
  await page.waitForSelector('#loginPassword');
  await page.fill('#loginPassword', '0838040634mn');

  // คลิกปุ่ม submit และรอ response
  await Promise.all([
    page.waitForResponse(resp => resp.url().includes('/login') && resp.status() < 500),
    page.click('button[type="submit"]')
  ]);

  await page.waitForTimeout(2000);

  // เขียนไฟล์ requests.json
  fs.writeFileSync('requests.json', JSON.stringify(requests, null, 2));
  console.log('✅ Captured requests saved to requests.json');

  await browser.close();
})();
