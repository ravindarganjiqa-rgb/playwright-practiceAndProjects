import {test, expect}from '@playwright/test';


test('default goto uses load', async({ page })=>{

await page.goto("https://example.com");

let title = await page.title();

console.log('Title:', title);

await expect (page).toHaveURL("https://example.com");
console.log ('URL verified ✅' );
});

test('navigate with referer', async({page})=> {

await page.goto ("https://example.com", {
    referer: "https://google.com"
});
console.log ("Google is the referer url");
console.log ("URL", page.url());

});