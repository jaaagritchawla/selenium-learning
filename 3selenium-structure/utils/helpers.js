export async function waitForElement(driver, locator, timeout = 5000) {
  return driver.wait(async () => {
    const el = await driver.findElement(locator);
    return el.isDisplayed();
  }, timeout);
}

export async function takeScreenshot(driver, filename = "screenshot.png") {
  const image = await driver.takeScreenshot();
  import("fs").then(fs => {
    fs.writeFileSync(filename, image, "base64");
  });
}
