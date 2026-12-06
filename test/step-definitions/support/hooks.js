import { Before, After, setDefaultTimeout } from "@cucumber/cucumber";
import { createDriver } from "../../../src/utils/driver.js";
import DashboardScreen from "../../../src/screens/actions/DashboardScreen.js";
import LoginScreen from "../../../src/screens/actions/LoginScreen.js";
import CheckoutScreen from "../../../src/screens/actions/CheckoutScreen.js";

setDefaultTimeout(60 * 1000);

Before(async function () {
  this.driver = await createDriver();

  //inisiasi page object
  this.dashboardScreen = new DashboardScreen(this.driver);
  this.loginScreen = new LoginScreen(this.driver);
  this.checkoutScreen = new CheckoutScreen(this.driver);
});

After(async function () {
  if (this.driver) {
    await this.driver.quit();
  }
});
