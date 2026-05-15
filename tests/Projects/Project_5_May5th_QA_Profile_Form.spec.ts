
import { test, expect } from "playwright/test";


test('qaProfile', async({page})=>{
await page.goto ('https://app.thetestingacademy.com/playwright/tables/practice');

await page.locator('#first-name').fill('Ravindar');
await page.locator('#last-name').fill('G');
await page.getByTestId('gender-male').check();
await page.locator('#years-experience').selectOption('7');

await page.getByTestId('profession-automation').click();
await page.getByTestId('tool-uft').check();
await page.getByTestId('continent-north-america').check();
//await page.getByText('Save profile').click();

await page.locator('#profile-submit').click();


})
