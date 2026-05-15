import {test, expect} from "@playwright/test";

test("set referer for entire context", async({browser})=>{

let context = await browser.newContext ({
    extraHTTPHeaders: {
        "referer": "https://thetestingacadamy.com"
    }
});

let page = await context.newPage();

await page.goto("https://app.vwo.com/#login");

console.log (" Page1-- Partner Referer Included")


await page.goto("https://katalon-demo-cura.herokuapp.com");

console.log (" Page2-- Partner Referer Included")


})