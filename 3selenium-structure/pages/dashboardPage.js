import { By } from "selenium-webdriver";

const welcomeMessage = By.id("welcome");

export async function getWelcomeMessage(driver) {
  return driver.findElement(welcomeMessage).getText();
}
