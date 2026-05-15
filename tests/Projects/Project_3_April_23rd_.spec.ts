// steps:
// goto https://katalon-demo-cura.herokuapp.com/
// Click on [Make Appointment] button
//  enter the username and password then click on [Login]
//  verify the URL and Verify the text "Make APointment  on Page"

import {test, expect} from "@playwright/test"

test ("verify the URL and text", async({page})=>{

    // increased timeout to 30s to avoid intermittent navigation timeouts
    await page.goto("https://katalon-demo-cura.herokuapp.com/", { timeout: 30000 });

    await page.locator("#btn-make-appointment").click();

    await page.locator("#txt-username").fill("John Doe");

    await page.locator("#txt-password").fill("ThisIsNotAPassword");

    await page.locator("#btn-login").click();

   expect(page).toHaveURL('https://katalon-demo-cura.herokuapp.com/#appointment');

   let expMsg = page.locator("//h2[text()='Make Appointment']");

   await expect (expMsg).toContainText("Make Appointment");

















}
);

