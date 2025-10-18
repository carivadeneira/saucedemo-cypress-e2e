import LoginPage from "../pages/LoginPage";
import InventoryPage from "../pages/InventoryPage";
import CartPage from "../pages/CartPage";
import CheckoutPage from "../pages/CheckoutPage";
import ConfirmationPage from "../pages/ConfirmationPage";

describe("SauceDemo - Flujo de compra", () => {
  const creds = { username: "standard_user", password: "secret_sauce" };

  it('Completa la compra hasta ver "THANK YOU FOR YOUR ORDER"', () => {
    // Login
    LoginPage.visit();
    LoginPage.login(creds.username, creds.password);

    // Inventario
    InventoryPage.assertLoaded();
    InventoryPage.addTwoProducts();
    InventoryPage.goToCart();

    // Carrito
    CartPage.assertLoaded();
    CartPage.proceedToCheckout();

    // Checkout
    CheckoutPage.fillStepOne({
      firstName: "Carlos",
      lastName: "Rivadeneira",
      postalCode: "170515",
    });
    CheckoutPage.finishOrder();

    // Confirmación
    ConfirmationPage.assertThankYou();
    ConfirmationPage.backToProducts();
  });
});
