//https://app.thetestingacademy.com/playwright/frames/

import {test,expect} from '@playwright/test';

test ('Verify', async({page})=> {

    await page.goto('https://app.thetestingacademy.com/playwright/frames/');

    // await page.frameLocator('#frame-one').locator('#RESULT_TextField-1').fill('Tiago');
    // await page.frameLocator('#frame-one').locator('#RESULT_TextField-2').fill('Ravindar');
    // await page.frameLocator('#frame-one').locator('#RESULT_TextField-3').fill('TG 07 G3637');
    // await page.frameLocator('#frame-one').locator('#RESULT_RadioButton-1').selectOption('Sedan');
    // await page.frameLocator('#frame-one').locator('#RESULT_TextField-4').fill('2025');
    // await page.frameLocator('#frame-one').locator('#RESULT_TextArea-1').fill('New Vehicle');
    // await page.frameLocator('#frame-one').getByText('Submit registration').click();

    //OR 
    let VehicleRegForm  = page.frameLocator('#frame-one');

    await VehicleRegForm.locator('#RESULT_TextField-1').fill('Tiago');
    await VehicleRegForm.locator('#RESULT_TextField-2').fill('Ravindar');
    await VehicleRegForm.locator('#RESULT_TextField-3').fill('TG 07 G3637');
    await VehicleRegForm.locator('#RESULT_RadioButton-1').selectOption('Sedan');
    await VehicleRegForm.locator('#RESULT_TextField-4').fill('2025');
    await VehicleRegForm.locator('#RESULT_TextArea-1').fill('New Vehicle');
    await VehicleRegForm.getByText('Submit registration').click();  
    let outPut: string=  await VehicleRegForm.locator('#vehicle-output').innerText(); 

    console.log(outPut)

    //expect(VehicleRegForm).toContain(outPut);
})


