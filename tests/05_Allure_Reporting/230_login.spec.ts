import { test, expect} from "@playwright/test";

test( "Verify the login ", async({page})=>{
    await page.goto ("https://app.vwo.com/#login");
    await page.waitForTimeout(3000);  

    await page.locator("#login-username").fill("opg73@singleuseemail.site");
    await page.locator("#login-password").fill("Wingify@4321");
    
    await page.locator("#js-login-btn").click();


}
)