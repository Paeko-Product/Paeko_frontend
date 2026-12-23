import { test, expect } from '@playwright/test';

const user = { id: 'private-account-984', email: 'private-user-713@example.com' };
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

test('markets use real token logos without any sample quotes', async ({ page }) => {
  await page.goto('/');
  for (const symbol of ['USDT','USDC','BTC','ETH']) {
    const icon = page.getByAltText(symbol, { exact:true });
    await expect.poll(()=>icon.evaluate(img=>img.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(page.locator('#calculator, #rates').getByText(/demo|example|illustrative|₦/i)).toHaveCount(0);
  await page.goto('/trade');
  await expect(page.locator('.pk-assets .pk-soon')).toHaveCount(4);
  await expect(page.getByText(/Review example|Example Bank|Preview tracking/)).toHaveCount(0);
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

test('OTP sign-in restores the requested protected page', async ({ page }) => {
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
  await page.goto('/trade');
  await page.getByLabel('Email address').fill(user.email);
  await page.getByRole('button', { name: 'Continue with email' }).click();
  await page.getByLabel('Digit 1').fill('123456');
  await page.getByRole('button', { name: 'Verify & continue' }).click();
  await expect(page).toHaveURL(/\/trade$/);
  await expect(page.getByText('Markets', { exact:false })).toBeVisible();
});

test('overview keeps identity details on the profile page', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page.getByText('Available balance')).toBeVisible();
  await expect(page.getByText('Recent activity')).toBeVisible();
  for (const detail of [user.id, user.email, user.email.split('@')[0], 'Account details', 'Email OTP sign-in']) {
    await expect(page.getByText(detail, { exact: false })).toHaveCount(0);
  }
  await page.getByRole('link', { name: 'Open my profile' }).click();
  await expect(page.getByLabel('Sign-in email')).toHaveValue(user.email);
});
test('scrollbars stay hidden while the page and short sidebar scroll', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveCSS('scrollbar-width', 'none');
  await expect(page.locator('#rates')).toBeAttached();
  await page.keyboard.press('PageDown');
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);

  const { width } = page.viewportSize();
  await page.setViewportSize({ width, height: 390 });
  await page.goto('/dashboard');
  const menu = page.locator('#account-menu');
  const trigger = page.getByRole('button', { name: 'More', exact: true });
  if (width <= 800) {
    await expect(menu).toBeHidden();
    await trigger.click();
    await expect(page.getByRole('button', { name: 'Close menu' })).toBeFocused();
  }
  await expect(menu).toHaveCSS('scrollbar-width', 'none');
  await menu.getByRole('button', { name: 'Sign out' }).scrollIntoViewIfNeeded();
  await expect.poll(() => menu.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  if (width <= 800) {
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(trigger).toBeFocused();
  }
});

test('bottom navigation is mobile only and More opens the account drawer', async ({ page }) => {
  await page.goto('/dashboard');
  const tabs = page.getByRole('navigation', { name: 'Quick navigation' });
  if (page.viewportSize().width > 800) {
    await expect(tabs).toBeHidden();
    await expect(page.locator('#account-menu')).toBeVisible();
    return;
  }
  await expect(page.locator('.dash-header button')).toHaveCount(0);
  await expect(tabs.locator('svg')).toHaveCount(4);
  await expect(tabs).toHaveCSS('position', 'fixed');
  await expect(tabs).toHaveCSS('bottom', '0px');
  for (const [label, path] of [['Exchange','trade'], ['Transactions','transactions'], ['Home','dashboard']]) {
    const link = tabs.getByRole('link', { name: label, exact: true });
    await link.click();
    await expect(page).toHaveURL(new RegExp('/' + path + '$'));
    await expect(link).toHaveAttribute('aria-current','page');
  }
  await tabs.getByRole('button', { name: 'More' }).click();
  const drawer = page.getByRole('dialog', { name: 'Account menu' });
  await drawer.getByRole('link', { name: 'My profile' }).click();
  await expect(drawer).toBeHidden();
  await expect(page.getByLabel('Sign-in email')).toBeVisible();
  await expect(tabs).toBeVisible();
});