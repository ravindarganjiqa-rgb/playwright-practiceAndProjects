import { test, expect, Locator } from '@playwright/test';
import strict from 'node:assert/strict';


test('multiple elements - find paragraphs on example.com', async ({ page }) => {
	await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');

	
    let rightPannelLinksText : string[] = await page.locator('div.list-group > a').allInnerTexts();

    console.log (rightPannelLinksText.length);    
    for(const linkText of rightPannelLinksText){
        console.log(linkText);
        if ( linkText === 'My Account'){

            await page.getByText(linkText).first().click();
            break;
        }
    }

    let rightPannelLinks : Locator[]= await page.locator('div.list-group > a').all();
	
    for (const link of rightPannelLinks ){

        console.log (await link.getAttribute('href'))
    }
})

