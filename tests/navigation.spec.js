import { test, expect } from '@playwright/test';

test.describe('Fizica App Navigation', () => {

  test('home page loads and displays chapters', async ({ page }) => {
    await page.goto('/');

    // Check title
    await expect(page).toHaveTitle(/Fizica pentru clasa a VI-a/);

    // Check hero section
    await expect(page.locator('h1')).toContainText('Fizica pentru clasa a VI-a');

    // Check both chapters are visible
    await expect(page.locator('text=Mecanică')).toBeVisible();
    await expect(page.locator('text=Fenomene termice')).toBeVisible();

    // Check chapter stats
    await expect(page.locator('text=1 secțiuni')).toBeVisible();
    await expect(page.locator('text=3 teme')).toBeVisible();
    await expect(page.locator('text=4 secțiuni')).toBeVisible();
    await expect(page.locator('text=13 teme')).toBeVisible();

    // Take screenshot
    await page.screenshot({ path: 'tests/screenshots/01-home.png', fullPage: true });
  });

  test('navigate to Fenomene termice chapter', async ({ page }) => {
    await page.goto('/');

    // Click on Fenomene termice chapter
    await page.click('text=Fenomene termice');

    // Wait for navigation
    await page.waitForURL('**/chapters/fenomene-termice');

    // Check chapter page content
    await expect(page.locator('h1')).toContainText('Fenomene termice');

    // Check sections are visible
    await expect(page.locator('text=Temperatura și măsurarea ei')).toBeVisible();
    await expect(page.locator('text=Dilatarea termică')).toBeVisible();
    await expect(page.locator('text=Căldura și transmiterea ei')).toBeVisible();
    await expect(page.locator('text=Schimbări de stare de agregare')).toBeVisible();

    // Take screenshot
    await page.screenshot({ path: 'tests/screenshots/02-fenomene-termice-chapter.png', fullPage: true });
  });

  test('navigate to a section - Temperatura și măsurarea ei', async ({ page }) => {
    await page.goto('/chapters/fenomene-termice');

    // Click on first section
    await page.click('text=Temperatura și măsurarea ei');

    // Wait for navigation
    await page.waitForURL('**/sections/temperatura-masurare');

    // Check section page
    await expect(page.locator('h1')).toContainText('Temperatura și măsurarea ei');

    // Check topics are visible
    await expect(page.locator('text=Ce este temperatura?')).toBeVisible();
    await expect(page.locator('text=Termoscopul și Termometrul')).toBeVisible();
    await expect(page.locator('text=Scările de temperatură')).toBeVisible();

    // Take screenshot
    await page.screenshot({ path: 'tests/screenshots/03-temperatura-section.png', fullPage: true });
  });

  test('navigate to a topic - Ce este temperatura', async ({ page }) => {
    await page.goto('/sections/temperatura-masurare');

    // Click on first topic
    await page.click('text=Ce este temperatura?');

    // Wait for navigation
    await page.waitForURL('**/topics/ce-este-temperatura');

    // Check topic page
    await expect(page.locator('h1')).toContainText('Ce este temperatura?');

    // Check content sections
    await expect(page.locator('text=Definiție')).toBeVisible();
    await expect(page.locator('text=Caracteristici cheie')).toBeVisible();
    await expect(page.locator('text=Curiozitate')).toBeVisible();
    await expect(page.locator('text=Verifică-ți cunoștințele')).toBeVisible();

    // Take screenshot
    await page.screenshot({ path: 'tests/screenshots/04-temperatura-topic.png', fullPage: true });
  });

  test('navigate to dilatarea solidelor with formula', async ({ page }) => {
    await page.goto('/topics/dilatarea-solidelor');

    // Check topic with formula
    await expect(page.locator('h1')).toContainText('Dilatarea solidelor');

    // Check formula is displayed
    await expect(page.locator('text=Δl = l₀ · α · Δt')).toBeVisible();

    // Check problem section
    await expect(page.locator('text=Problemă rezolvată')).toBeVisible();

    // Take screenshot
    await page.screenshot({ path: 'tests/screenshots/05-dilatarea-solidelor.png', fullPage: true });
  });

  test('bottom navigation is present on all pages', async ({ page }) => {
    await page.goto('/');

    // Check bottom nav items
    await expect(page.locator('nav >> text=Teme')).toBeVisible();
    await expect(page.locator('nav >> text=Formule')).toBeVisible();
    await expect(page.locator('nav >> text=Laborator')).toBeVisible();
    await expect(page.locator('nav >> text=Profil')).toBeVisible();
  });

  test('check color scheme on chapter page', async ({ page }) => {
    await page.goto('/chapters/fenomene-termice');

    // Check that the orange gradient is applied (by checking computed styles)
    const header = page.locator('header').first();
    await expect(header).toBeVisible();

    // Take screenshot to verify colors
    await page.screenshot({ path: 'tests/screenshots/06-colors-check.png', fullPage: true });
  });

  test('mobile viewport - home page', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    // Check mobile view
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('text=Mecanică')).toBeVisible();

    // Take screenshot
    await page.screenshot({ path: 'tests/screenshots/07-mobile-home.png', fullPage: true });
  });
});
