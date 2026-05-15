import{ test,expect } from "@playwright/test";


test('goto with different waitUntil Options', async ({ page }) => {

await page.goto('https://app.com', {waitUntil:'commit'});

console.log ('commit: Server responded');

// wait for html to be parsed
await page.goto('https://app.com', {waitUntil: 'domcontentloaded'})
console.log ('omcontentloaded: HTML parsed');


// Default wait for everything (Images, CSS )
await page.goto('https://google.com', {waitUntil: 'load'})
console.log ('load: All Resources loaded');

// Slowest networkIdle
await page.goto('https://google.com', {waitUntil: 'networkidle'})
console.log ('networkidle: No more requests pending in network tab of inspect browser');

});