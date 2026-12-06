import dashboardLocator from "../locators/dashboardLocator.js";
import { until } from "selenium-webdriver";

class DashboardScreen {
  constructor(driver) {
    this.driver = driver;
  }

  async clickProduct() {
    const product = await this.driver.wait(
      until.elementLocated(dashboardLocator.productList.sauceLabBackpack),
      5000,
    );
    await product.click();
  }

  async addToCart() {
    await this.driver
      .findElement(dashboardLocator.detailProduct.addToCartBtn)
      .click();
  }

  async getProductTitle() {
    const title = await this.driver.wait(
      until.elementLocated(dashboardLocator.detailProduct.titleProduct),
      5000,
    );

    return await title.getText();
  }

  async sortProduct() {
    await this.driver
      .findElement(dashboardLocator.sortProduct.activeDropdown)
      .click();
  }

  async selectSortOption(option) {
    let element = await this.driver.wait(
      until.elementLocated(dashboardLocator.sortProduct.sortOption(option)),
      5000,
    );
    await element.click();
  }

  async getActiveDropdown() {
    await this.sortProduct();

    const selectedText = await this.driver.wait(
      until.elementLocated(dashboardLocator.sortProduct.selectedSortText),
      5000,
    );
    return await selectedText.getText();
  }
}

export default DashboardScreen;
