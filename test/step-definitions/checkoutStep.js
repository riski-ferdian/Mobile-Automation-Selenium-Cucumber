import CheckoutScreen from "../../src/screens/actions/CheckoutScreen.js";
import { When, Then } from "@cucumber/cucumber";
import assert from "assert";

Then(
  "product should be added to cart is {string}",
  async function (expectedText) {
    this.checkoutScreen = new CheckoutScreen(this.driver);
    const actualText = await this.checkoutScreen.verifyCheckout();
    assert.strictEqual(actualText, expectedText, "gagal menambahkan product");
  },
);
