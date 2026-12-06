import { By } from "selenium-webdriver";
const dashboardLocator = {
  detailProduct: {
    titleProduct: By.id("com.saucelabs.mydemoapp.android:id/productTV"),
    addToCartBtn: By.id("com.saucelabs.mydemoapp.android:id/cartBt"),
  },

  productList: {
    sauceLabBackpack: By.id("com.saucelabs.mydemoapp.android:id/productIV"),
  },
};

export default dashboardLocator;
