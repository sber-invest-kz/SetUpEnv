const { expect, test } = require('@playwright/test');

async function openHome(page) {
  const response = await page.goto('/', { waitUntil: 'domcontentloaded' });
  expect(response?.ok(), 'Homepage HTTP response').toBe(true);
  await expect(page.getByRole('heading', {
    level: 1,
    name: /Личные финансы, инвестиции и налогообложение/i,
  })).toBeVisible();
}

test('Stage 1 · homepage renders within the viewport', async ({ page }) => {
  await openHome(page);
  await expect(page.getByRole('link', { name: /Записаться на консультацию/i }).first()).toBeVisible();
  await expect.poll(() => page.evaluate(() =>
    document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )).toBeLessThanOrEqual(1);
});

for (const catalog of [
  { name: /Все услуги/i, path: '/services', title: /Услуги/i },
  { name: /Все курсы/i, path: '/courses', title: /Курсы/i },
]) {
  test(`Stage 2 · homepage links to ${catalog.path}`, async ({ page }) => {
    await openHome(page);
    await page.getByRole('main').getByRole('link', { name: catalog.name })
      .click();
    await expect(page).toHaveURL(url => url.pathname.replace(/\/$/, '') === catalog.path);
    await expect(page).toHaveTitle(catalog.title);
  });
}

test('Stage 3 · sign-in opens from the public header', async ({ page }) => {
  await openHome(page);
  const signIn = page.getByRole('button', { name: 'Войти', exact: true })
    .and(page.locator(':visible'));
  await signIn.first().click();
  await expect(page.locator('input[type="password"]:visible').first()).toBeVisible();
});

test('Stage 4 · consultation displays its contact form', async ({ page }) => {
  await openHome(page);
  await page.getByRole('link', { name: /Записаться на консультацию/i }).first().click();
  await expect(page).toHaveURL(url => url.pathname === '/services/consultation');
  await expect(page.getByPlaceholder('Иванов Иван')).toBeVisible();
  await expect(page.getByPlaceholder('ivanov@gmail.com')).toBeVisible();
});
