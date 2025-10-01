import { expect } from "chai";
import { createDriver } from "../utils/driverFactory.js";
import { config } from "../utils/config.js";
import * as basePage from "../pages/basePage.js";
import * as loginPage from "../pages/loginPage.js";
import * as dashboardPage from "../pages/dashboardPage.js";

describe("Login Tests", function () {
  this.timeout(40000);
  let driver;

  before(async () => {
    driver = await createDriver();
  });

  after(async () => {
    await driver.quit();
  });

  it("should login with valid credentials", async () => {
    await basePage.open(driver, config.baseUrl + "/login");
    await loginPage.login(driver, config.username, config.password);
    const msg = await dashboardPage.getWelcomeMessage(driver);
    expect(msg).to.include("Welcome");
  });
});
