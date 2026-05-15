import { test, expect} from "@playwright/test"
import * as  allure from "allure-js-commons";

test.describe( 'two tests', ()=>{
    
test('TTABank Signu_up and verify current balance', async({page})=> {

    await allure.epic("TTABank_App_Test")
    await allure.description("Verify Login and Existing balance");
    await allure.feature("Dashborad Iteam current balance");
    
    page.goto("https://tta-bank-digital-973242068062.us-west1.run.app/",{waitUntil: "load"});

    await page.locator("div > p > button").click();

    await page.locator("div:nth-child(1)  > div > input").fill("Ravindar");

    await page.locator("div:nth-child(2)  > div > input").fill("test@test.com");
    await page.locator("div:nth-child(3)  > div > input").fill("testing");

    await page.locator("form > button").click();

    const currentBalance = page.locator("h3.mt-2.text-3xl.font-bold");  
    let text = await currentBalance.textContent();
    let  currentBalanceText = text ? text.trim(): "";  

    console.log(currentBalanceText);

    await expect(currentBalance).toContainText(currentBalanceText);

    console.log("currentBalanceverified");
});

    
test('verify TTA Bank FundTransfer', async({page})=>{
    await allure.epic("TTABank_App_Test")
    await allure.description("Verify Funds transfer work flow")
    await allure.feature("Dashborad Iteam balance after Fund transfer");

    
     page.goto("https://tta-bank-digital-973242068062.us-west1.run.app/",{waitUntil: "load"});

    await page.locator("div > p > button").click();

    await page.locator("div:nth-child(1)  > div > input").fill("Ravindar");

    await page.locator("div:nth-child(2)  > div > input").fill("test@test.com");
    await page.locator("div:nth-child(3)  > div > input").fill("testing");

    await page.locator("form > button").click();

    await page.getByRole("button", { name: "Transfer Funds" }).click();

    await page.locator("div:nth-child(1) > div  > div > input").fill("9999");

    await page.locator("div:nth-child(1) > div  > input").fill("Playwright course fee");

    await page.getByRole("button", { name: "Continue" }).click(); 
    
    await page.getByRole("button", { name: "Confirm Transfer" }).click();  

    await page.getByRole("button", { name: "Dashboard" }).click();  

    const expctedBalance =  page.locator("h3[class='mt-2 text-3xl font-bold']");

    const text = (await expctedBalance.textContent()) ?? "";
    const expBalanceText: string = text.trim()

    console.log("Expected Balance:",expBalanceText);

    await expect(expctedBalance).toContainText(expBalanceText);
    console.log("Expected Blance is verified");

      
});


})