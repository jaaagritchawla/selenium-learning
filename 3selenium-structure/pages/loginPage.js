import { By } from "selenium-webdriver";

const usernameInput = By.id("username");
const passwordInput = By.id("password");
const loginButton = By.id("loginBtn");

export async function login(driver, username, password) {
  await driver.findElement(usernameInput).sendKeys(username);
  await driver.findElement(passwordInput).sendKeys(password);
  await driver.findElement(loginButton).click();
}
