 
import { test, expect, Locator } from 'playwright/test';

const URL : string = 'https://selectorshub.com/xpath-practice-page/';


 test.describe('ShadowDom_Elements', ()=>{


  test('Interact withshadowdom elements', async({page})=>{
   await page.goto(URL);

  const userLogin : Locator = page.locator('div[id="userName"]');
  await userLogin.getByPlaceholder(/enter name/i).fill('Ravindar');
  await userLogin.getByPlaceholder(/pizza name/i).fill('Mexican Green Wave');

 //After entering Pizza, Shawdow root closed. Not able to locate the element SO, 
 // Find the next field with Keyboard key TAB Press

 page. keyboard.press('Tab');
 await page.keyboard.type('Its Correct');

 page. keyboard.press('Tab');
 page. keyboard.press('Tab');
 await page.keyboard.type('MypASSwORD#123');

 // After executing the test, Browser is not closing automatically. So,
 // I didn't added Timeout at the end.
  })

  })
