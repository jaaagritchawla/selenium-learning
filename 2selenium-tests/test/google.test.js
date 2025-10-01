import { Builder, By, Key } from 'selenium-webdriver';
import { ServiceBuilder, Options } from 'selenium-webdriver/chrome.js';
import { expect } from 'chai';
import fs from 'fs';

// Path to your chromedriver.exe
const chromeDriverPath = 'C:\\Users\\JagritChawla\\Downloads\\chromedriver-win64\\chromedriver-win64\\chromedriver.exe';

describe('Google Search Test', function () {
  this.timeout(40000); // Increase timeout for slow startup

  let driver;

  before(async function () {
    const service = new ServiceBuilder(chromeDriverPath);
    const options = new Options();

    // Optional: Run headless if you don’t want to open a browser window
    // options.addArguments('--headless', '--disable-gpu');

    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeService(service)
      .setChromeOptions(options)
      .build();
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  it('should search for "Selenium"', async function () {
    await driver.get('https://www.google.com');
    const searchBox = await driver.findElement(By.name('q'));
    await searchBox.sendKeys('Selenium', Key.RETURN);
    await driver.sleep(2000); // Wait a bit for results to load
    const title = await driver.getTitle();
    expect(title).to.include('Selenium');
  });

  afterEach(async function () {
    if (this.currentTest.state === 'failed') {
      const screenshot = await driver.takeScreenshot();
      const filename = `./mochawesome-report/${this.currentTest.title.replace(/[^a-z0-9]/gi, '_')}.png`;
      fs.writeFileSync(filename, screenshot, 'base64');
    }
  });
});
