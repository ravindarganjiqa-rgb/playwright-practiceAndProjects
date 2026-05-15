import { test, expect } from "@playwright/test"

test('csslocators', async({page})=> {

await page.goto("https://awesomeqa.com/css/");

const all_Spams = page.locator("div.first > span:nth-child(2n+1)")

})