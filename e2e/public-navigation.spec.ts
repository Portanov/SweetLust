import { expect, test } from '@playwright/test';

test.describe('WEB-01 / WEB-03 - navegación y validación del frontend', () => {
  test('carga el catálogo, busca un producto y conserva una respuesta válida', async ({ page }) => {
    await page.route('**/api/products**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          products: [
            {
              id: 1,
              title: 'Producto de prueba',
              category: 'Accesorios',
              price: 250,
              final_price: 250,
              image: '/images/page/shop.jpg',
              stock: 5,
            },
          ],
          total: 1,
          page: 1,
          limit: 10,
        }),
      });
    });
    await page.route('**/api/products/categories', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([{ category: 'Accesorios', count: 1 }]),
      });
    });

    await page.goto('/shop');
    await expect(page.getByRole('heading', { name: 'Sexy Shop' })).toBeVisible();
    await expect(page.getByText('Producto de prueba')).toBeVisible();

    const search = page.getByPlaceholder('Buscar productos...');
    await search.fill('Producto de prueba');
    await expect(search).toHaveValue('Producto de prueba');
    await expect(page.getByText('Producto de prueba')).toBeVisible();
  });

  test('rechaza el acceso a una ruta protegida cuando no existe sesión', async ({ page }) => {
    await page.goto('/cart');
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByRole('heading', { name: 'Iniciar sesión' })).toBeVisible();
  });
});
