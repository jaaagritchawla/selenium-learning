import { expect } from "chai";
import { createDriver } from "../utils/driverFactory.js";
import { config } from "../utils/config.js";

describe("Google Search", function () {
  this.timeout(30000);
  let driver;

  before(async () => {  //runs once before all tests inside a describe
    driver = await createDriver();
  });

  after(async () => {   //runs once after all tests inside a describe
    await driver.quit();
  });

  it("should open Google and check title", async () => {
    await driver.get("https://google.com");
    const title = await driver.getTitle();
    expect(title).to.include("Google");
  });
});
