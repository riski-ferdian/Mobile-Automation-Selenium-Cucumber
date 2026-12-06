import { By } from "selenium-webdriver";
const dashboardLocator = {
  detailProduct: {
    titleProduct: By.id("com.saucelabs.mydemoapp.android:id/productTV"),
    addToCartBtn: By.id("com.saucelabs.mydemoapp.android:id/cartBt"),
  },

  productList: {
    sauceLabBackpack: By.id("com.saucelabs.mydemoapp.android:id/productIV"),
  },

  sortProduct: {
    activeDropdown: By.id("com.saucelabs.mydemoapp.android:id/sortIV"),
    sortOption: (option) =>
      By.xpath(`//android.widget.TextView[@text="${option}"]`),
    selectedSortText: By.xpath(
      '//android.widget.ImageView[@content-desc="Shows which sorting order is selected"]/following-sibling::android.widget.TextView',
    ),
  },
};

export default dashboardLocator;
