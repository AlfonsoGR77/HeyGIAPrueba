import { test, expect } from '@playwright/test';
/**ingreso de url del sistema a probar*/

//const { test, expect } = require('@playwright/test');

const URL = 'https://demoqa.com/login';
const Usuario_Valido = {
  Usuario: 'UsuarioP',
  Contraseña: 'Prueba1234*'
};
const Usuario_Invalido = {
  Usuario: 'UsuarioMalo',
  Contraseña: '1233457'
};

test.describe('Pruebas de Login', () => {

  test('Login inválido', async ({ page }) => {
    await page.goto(URL);
    await page.fill('#userName', Usuario_Invalido.Usuario);
    await page.fill('#password', Usuario_Invalido.Contraseña);
    await page.click('#login');

    const errorMessage = page.locator('#name');
    await expect(errorMessage).toHaveText('Invalid username or password!');
  });

  test('Login válido', async ({ page }) => {
    // IMPORTANTE: Asegúrate de haber creado este usuario manualmente antes.
    await page.goto(URL);
    await page.fill('#userName', Usuario_Valido.Usuario);
    await page.fill('#password', Usuario_Valido.Contraseña);
    await page.click('#login');

    // Validar redirección
    await expect(page).toHaveURL('https://demoqa.com/profile');

    // Validar que el nombre de usuario aparece en la página
    const usernameLabel = page.locator('#userName-value');
    await expect(usernameLabel).toHaveText(Usuario_Valido.Usuario);
  });
  

  // Prueba Fallo, toma de evidencia
  test('Login válido - forzando fallo en el header', async ({ page }) => {
    await page.goto('https://demoqa.com/login');
    await page.fill('#userName', 'tuUsuarioValido');
    await page.fill('#password', 'tuPasswordValido');
    await page.click('#login');

    // Aquí ponemos un texto incorrecto a propósito
    await expect(page.locator('.main-header')).toHaveText('Panel de Control');
  });

  // Prueba Fallo 2, valor no existente
  test('Elemento inexistente - debe fallar', async ({ page }) => {
    await page.goto('https://demoqa.com/login');

    await expect(page.locator('#no-existe')).toBeVisible();
  });
});