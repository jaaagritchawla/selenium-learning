import { Builder, By, Key, until } from 'selenium-webdriver';
import { ServiceBuilder, Options } from 'selenium-webdriver/chrome.js';

// Path to your chromedriver.exe
const chromeDriverPath = 'C:\\Users\\JagritChawla\\Downloads\\chromedriver-win64\\chromedriver-win64\\chromedriver.exe';

// Configure Chrome service
const service = new ServiceBuilder(chromeDriverPath);

const driver = await new Builder()
  .forBrowser('chrome')
  .setChromeService(service) // <-- This replaces setDefaultService
  .setChromeOptions(new Options()) // optional: for headless or custom flags
  .build();

try {
  await driver.get('https://youtube.com');
  await driver.manage().window().maximize(); //to fullscreen the window

  console.log("youtube hit");
  const searchBox = await driver.findElement(By.name('search_query'));
  
  // const searchBox = await driver.findElement(By.id('e1436e1p0 e16lr5x60 css-1alfz7h'));
  console.log(searchBox);
  await searchBox.sendKeys('Rickroll', Key.RETURN);



  //await driver.wait(until.titleContains('Selenium'), 10000);
  // Wait for search results to load by waiting for video titles to appear
  await driver.wait(until.elementLocated(By.className('style-scope ytd-video-renderer')), 10000);

// Find the first video element by its id
  const firstVideo = await driver.findElement(By.className('style-scope ytd-video-renderer'));

  // Click the first video to play it
  await firstVideo.click();
  


  console.log('Test completed successfully!');
} catch (error) {
  console.error('Error:', error);
}
