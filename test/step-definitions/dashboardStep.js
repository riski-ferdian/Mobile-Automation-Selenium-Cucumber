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

Then("dropdown option should be {string}", async function (expectedText) {
  const actualText = await this.dashboardScreen.getActiveDropdown();
  assert.strictEqual(actualText, expectedText, "gagal menampilkan product");
});

When("user sort product {string}", async function (option) {
  await this.dashboardScreen.sortProduct();
  await this.dashboardScreen.selectSortOption(option);
});
