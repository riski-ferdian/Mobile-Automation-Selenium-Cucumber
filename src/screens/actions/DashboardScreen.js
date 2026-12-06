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
}

export default DashboardScreen;
