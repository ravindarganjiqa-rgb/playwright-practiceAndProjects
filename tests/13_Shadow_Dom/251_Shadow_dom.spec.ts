import{test,expect} from '@playwright/test'

const URL : string = 'https://app.thetestingacademy.com/playwright/widgets/shadow-dom';

test.describe('Shadow_DomElements',()=>{

  test.beforeEach(async({page})=>{
    page.goto(URL);
  });

test('locate shadowDom',async({page})=>{
  const card = page.getByTestId ('card-account');
  await card.locator('input[name="email"]').fill('testing@acadomy.com');
  await card.locator('input[name="password"]').fill('testing#123');
  card.getByRole('button',{name: 'Submit'}).click();   
  
  await expect(page.locator('div#card-output')).toContainText('testing@acadomy.com');
});

test ('IncrementCounter In Shadowdom',async({page})=>{

   const cart  = page.getByTestId('counter-cart');
   cart.getByRole('button', {name: 'Increment'}).click();
   cart.getByRole('button', {name: 'Increment'}).click();
   await expect (cart.getByTestId('counter-value')).toHaveText('5');
  })

});