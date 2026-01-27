/**
 * Selenium WebDriver configuration with explicit chromedriver path
 */

const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const path = require('path');
const fs = require('fs');

const PROFILE_PATH = path.join(__dirname, 'chrome-profile');

async function createDriver() {
  console.log('🔵 Creating Chrome driver...');
  
  const chromedriverPath = path.join(
    __dirname,
    '../../../node_modules/chromedriver/lib/chromedriver/chromedriver.exe'
  );
  
  console.log('📂 ChromeDriver path:', chromedriverPath);
  
  const service = new chrome.ServiceBuilder(chromedriverPath);
  
  const options = new chrome.Options();
  options.addArguments('--disable-gpu');
  options.addArguments('--no-sandbox');
  options.addArguments('--disable-dev-shm-usage');
  options.addArguments('--window-size=1920,1080');

  console.log('🔵 Building driver...');
  
  try {
    const driver = await new Builder()
      .forBrowser('chrome')
      .setChromeService(service)
      .setChromeOptions(options)
      .build();

    console.log('🔵 Setting timeouts...');
    await driver.manage().setTimeouts({ implicit: 10000 });

    console.log('✅ Driver ready!');
    return driver;
  } catch (error) {
    console.error('❌ Error creating driver:', error.message);
    console.error('Full error:', error);
    throw error;
  }
}

async function restartDriver(driver) {
  if (driver) {
    console.log('🔴 Restarting driver...');
    try {
      await driver.restart();
    } catch (error) {
      console.error('Error restarting driver:', error.message);
    }
  }
}

/**
 * Creates a driver with a persistent Chrome profile
 */
async function createDriverWithProfile() {
  console.log('🔵 Creating Chrome driver with persistent profile...');
  
  // Create profile directory if it doesn't exist
  if (!fs.existsSync(PROFILE_PATH)) {
    fs.mkdirSync(PROFILE_PATH, { recursive: true });
  }
  
  const chromedriverPath = path.join(
    __dirname,
    '../../../node_modules/chromedriver/lib/chromedriver/chromedriver.exe'
  );
  
  console.log('📂 Profile path:', PROFILE_PATH);
  
  const service = new chrome.ServiceBuilder(chromedriverPath);
  
  const options = new chrome.Options();
  options.addArguments('--disable-gpu');
  options.addArguments('--no-sandbox');
  options.addArguments('--disable-dev-shm-usage');
  options.addArguments('--window-size=1920,1080');
  
  // ✅ Use persistent profile
  options.addArguments(`--user-data-dir=${PROFILE_PATH}`);
  options.addArguments('--profile-directory=Default');

  console.log('🔵 Building driver...');
  
  try {
    const driver = await new Builder()
      .forBrowser('chrome')
      .setChromeService(service)
      .setChromeOptions(options)
      .build();

    console.log('🔵 Setting timeouts...');
    await driver.manage().setTimeouts({ implicit: 10000 });

    console.log('✅ Driver ready!');
    return driver;
  } catch (error) {
    console.error('❌ Error creating driver:', error.message);
    throw error;
  }
}

async function quitDriver(driver) {
  if (driver) {
    console.log('🔴 Closing driver...');
    try {
      await driver.quit();
    } catch (error) {
      console.error('Error quitting driver:', error.message);
    }
  }
}

module.exports = { createDriver, createDriverWithProfile, quitDriver };