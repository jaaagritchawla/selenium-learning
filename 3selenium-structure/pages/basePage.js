export async function open(driver, url) {
  await driver.get(url);
}

export async function getTitle(driver) {
  return driver.getTitle();
}
