SauceDemo - Cypress E2E (Proyecto mínimo, sin reporters externos)

1) Requisitos previos
   - Instala Node.js LTS (18 o 20): https://nodejs.org/

2) Instalar dependencias
   - En la carpeta del proyecto:
     npm install

3) Ejecutar en modo interactivo (GUI)
   - npm run test:open
   - Selecciona: cypress/e2e/saucedemo_e2e.cy.js

4) Ejecutar en modo headless
   - npm run test:run
   - Evidencias automáticas:
       * Videos: cypress/videos
       * Screenshots (solo ante fallas): cypress/screenshots

5) Validaciones
   - Login correcto
   - 2 productos en carrito
   - Checkout con datos dummy
   - Confirmación: "THANK YOU FOR YOUR ORDER"
