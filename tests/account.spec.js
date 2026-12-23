import { test, expect } from '@playwright/test';

const user = { id: 'test', email: 'member@example.com' };
test.beforeEach(async ({ page }) => {
  await page.route('**/api/**', route => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/api/auth/me') return route.fulfill({ json: { data: { user } } });
    if (path === '/api/auth/logout') return route.fulfill({ json: { status: 'success' } });
    return route.abort();
  });
});

test('balance setting persists and sign out needs confirmation', async ({page}) => {
  await page.goto('/profile');
  const toggle = page.getByRole('checkbox');
  await toggle.check();
  await page.reload();
  await expect(toggle).toBeChecked();
  const button = page.getByRole('button',{ name:'Sign out of this device' });
  await button.click();
  await page.getByText('Cancel',{exact:true}).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await button.click();
  await page.getByRole('dialog').getByRole('button',{ name:'Sign out' }).click();
  await expect(page).toHaveURL(/\/signin$/);
});

test('failed logout can be retried', async ({page}) => {
  await page.route('**/api/auth/logout',route=>route.fulfill({status:503,json:{message:'Try later'}}),{times:1});
  await page.goto('/profile');
  await page.getByText('Sign out of this device').click();
  const submit = page.getByRole('dialog').getByRole('button',{name:'Sign out'});
  await submit.click();
  await expect(page.getByRole('alert')).toHaveText('Try later');
  await submit.click();
  await expect(page).toHaveURL(/\/signin$/);
});

test('calculator carries the amount into a preview', async ({page}) => {
  await page.goto('/');
  await page.locator('#amount').fill('25');
  await page.getByRole('button',{name:'Preview sale'}).click();
  await page.getByText('Review example').click();
  await expect(page.getByText('Sell 25 USDT')).toBeVisible();
  await page.getByText('Preview tracking').click();
  await expect(page.getByText(/No order was placed/)).toBeVisible();
});

test('account pages fit the viewport', async ({page}) => {
  for (const path of ['dashboard','profile','trade','transactions','verification','banks','notifications','support','terms','privacy']) {
    await page.goto('/'+path);
    await expect(page.locator('h1')).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth), path).toBe(true);
  }
});

test('expired session requires sign in', async ({page}) => {
  await page.route('**/api/auth/me', route=>route.fulfill({status:401,json:{message:'Expired'}}));
  await page.goto('/profile');
  await expect(page).toHaveURL(/\/signin$/);
});

test('OTP sign-in restores a planned purchase', async ({ page }) => {
  let verified = false;
  await page.route('**/api/auth/me', route => verified
    ? route.fulfill({ json: { data: { user } } })
    : route.fulfill({ status: 401, json: { message: 'Sign in' } }));
  await page.route('**/api/auth/request-otp', route => {
    expect(route.request().postDataJSON()).toEqual({ email: user.email });
    return route.fulfill({ json: { data: { email: user.email } } });
  });
  await page.route('**/api/auth/verify-otp', route => {
    expect(route.request().postDataJSON()).toEqual({ email: user.email, code: '123456' });
    verified = true;
    return route.fulfill({ json: { data: { user } } });
  });
  await page.goto('/trade?side=buy&asset=USDT&amount=15');
  await page.getByLabel('Email address').fill(user.email);
  await page.getByRole('button', { name: 'Continue with email' }).click();
  await page.getByLabel('Digit 1').fill('123456');
  await page.getByRole('button', { name: 'Verify & continue' }).click();
  await page.getByText('Review example').click();
  await expect(page.getByText('Buy 15 USDT')).toBeVisible();
});
