import { expect, test } from '@playwright/test';

const apiBaseUrl = process.env.API_BASE_URL ?? 'https://api.sweetylust.com/api';

test.describe('WEB-01 / WEB-02 / WEB-06 - contratos HTTP', () => {
  test.beforeEach(async ({}, testInfo) => {
    testInfo.skip(
      process.env.RUN_API_TESTS !== 'true',
      'Activa RUN_API_TESTS=true cuando el backend esté disponible.',
    );
  });

  test('GET de productos devuelve JSON consistente y no secretos', async ({ request }) => {
    const response = await request.get(`${apiBaseUrl}/products`);
    expect(response.status(), await response.text()).toBe(200);
    const body = await response.json();
    expect(body).toEqual(expect.any(Object));

    const serialized = JSON.stringify(body).toLowerCase();
    expect(serialized).not.toContain('password');
    expect(serialized).not.toContain('token');
    expect(serialized).not.toContain('secret');
  });

  test('una operación protegida sin credenciales no responde como éxito', async ({ request }) => {
    const response = await request.get(`${apiBaseUrl}/cart`);
    expect([401, 403]).toContain(response.status());
  });
});
