import { test, expect } from '@playwright/test';

const BASE_URL = 'https://robot-lab-five.vercel.app/login';

test.describe('Login Tests', () => {

  test('Login สำเร็จ (Success)', async ({ page }) => {
    await page.goto(BASE_URL);

    // รอช่อง Email ขึ้นมา
    await page.waitForSelector('#loginEmail');
    // กรอกข้อมูลถูกต้อง
    await page.fill('#loginEmail', 'chatupat.a@gkumail.com');
    await page.fill('#loginPassword', '0838640634mn');

    // กดปุ่ม Login
    await Promise.all([
      page.waitForResponse(resp => resp.url().includes('/api/login') && resp.status() < 500),
      page.click('button[type="submit"]')
    ]);

    // เก็บ screenshot
    await page.screenshot({ path: 'results/screenshots/login-success.png', fullPage: true });

    // ตรวจข้อความผลลัพธ์ (สมมติว่าเว็บขึ้นข้อความว่า "Login successful")
    await expect(page.locator('text=Login successful')).toBeVisible({ timeout: 5000 });
  });

  test('Login ไม่สำเร็จ (Fail)', async ({ page }) => {
    await page.goto(BASE_URL);

    // กรอกข้อมูลผิด
    await page.fill('#loginEmail', 'wrong@example.com');
    await page.fill('#loginPassword', 'wrongpass');

    // กดปุ่ม Login
    await Promise.all([
      page.waitForResponse(resp => resp.url().includes('/api/login') && resp.status() >= 400),
      page.click('button[type="submit"]')
    ]);

    // เก็บ screenshot
    await page.screenshot({ path: 'results/screenshots/login-fail.png', fullPage: true });

    // ตรวจข้อความ error (สมมติว่าเว็บขึ้น "Invalid credentials")
    await expect(page.locator('text=Invalid credentials')).toBeVisible({ timeout: 5000 });
  });

});
