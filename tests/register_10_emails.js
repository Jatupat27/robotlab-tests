// tests/register_10_emails.js
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  await page.goto('https://robot-lab-five.vercel.app');

  const emails = Array.from({length:10}, (_,i) => `testuser${i+1}+robotlab@example.com`);
  for (let i=0;i<emails.length;i++){
    // ปรับ selector ให้ตรงฟอร์มสมัครบนเว็บ
    // await page.click('text=Register'); // ถ้าต้องเปิด modal
    // await page.fill('input[name="email"]', emails[i]);
    // await page.fill('input[name="password"]', 'Password123!');
    // await Promise.all([ page.waitForResponse(r => r.url().includes('/api/register')), page.click('button[type="submit"]') ]);

    await page.waitForTimeout(2000);
    await page.screenshot({ path: `results/screenshots/register-${i+1}.png`, fullPage: true });
    console.log('Captured screenshot for', emails[i]);
    await page.waitForTimeout(30000); // รอ 30s ตามหมายเหตุ
  }

  await browser.close();
})();
