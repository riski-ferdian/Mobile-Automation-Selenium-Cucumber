import { When, Then } from "@cucumber/cucumber";
import assert from "assert";

When("user tap the product", async function () {
  await this.dashboardScreen.clickProduct();
});

When("user tap add to cart button", async function () {
  await this.dashboardScreen.addToCart();
});

Then("redirect to product detail", async function () {
  const actualTitle = await this.dashboardScreen.getProductTitle();
  assert.strictEqual(
    actualTitle,
    "Sauce Labs Backpack",
    "gagal menampilkan product detail",
  );
});
