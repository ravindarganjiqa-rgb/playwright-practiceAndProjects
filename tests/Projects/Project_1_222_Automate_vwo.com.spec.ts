import { test, expect }from "@playwright/test"

test ("app vwm", async ({page})=> {

    await page.goto ("https://app.vwo.com/#login");


    //Creates locators--> nothing haapnes (No Actions/activities with these locators)

    let userNameField = page.locator("#login-username");
    let passWordField = page.locator("#login-password");
    let  signInButton = page.locator("#js-login-btn");

    // Find the elements and Act on it(auto wait)
    userNameField.fill("admim.admin");
    passWordField.fill("admin");
    signInButton.click();
    console.log(" login  attempted✅");

    let exp_ErrorMsg = page.locator("#js-notification-box-msg");

   await expect(exp_ErrorMsg).toContainText("Your email, password, IP address or location did not match");

    
}
)
