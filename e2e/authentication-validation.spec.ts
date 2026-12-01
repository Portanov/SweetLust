import { expect, test } from '@playwright/test';

test.describe('WEB-03 / WEB-04 - validación y autenticación', () => {
  test('bloquea el envío con correo inválido y contraseña fuera del límite', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Correo electrónico').fill('correo-no-valido');
    await page.locator('input[type="password"]').fill('123');
    await page.locator('input[type="password"]').press('Tab');
    await page.getByRole('button', { name: 'Continuar' }).click();

    await expect(page.getByText('Ingresa un correo válido')).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('no permite continuar con campos vacíos y permite acceder al registro', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('button', { name: 'Continuar' }).click();
    await expect(page.getByText('Ingresa un correo válido')).toBeVisible();
    await expect(page.getByText('Mínimo 6 caracteres')).toBeVisible();

    await page.getByRole('link', { name: 'Regístrate' }).click();
    await expect(page).toHaveURL(/\/register$/);
    await expect(page.getByRole('heading', { name: 'Crear cuenta' })).toBeVisible();
  });
});
