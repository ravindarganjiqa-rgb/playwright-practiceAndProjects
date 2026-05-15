import{test,expect} from '@playwright/test'
import { only } from 'node:test';

//to Skip test

test.skip('skipping test',  async({page}) => {
    await page.goto('https://app.vwo.com');
        //test is skipped
}
)

// Only run this test
test.only('focused test',  async({page}) => {
    await page.goto('https://app.vwo.com');
        // Only this test runs        
}
)
 // mark as fail
test.fail('expected to failed',  async({page}) => {
    await page.goto('https://app.vwo.com');
        //test  is expected to failed
}
)

//slow test

test.slow('executeslowly', async({page}) => {
    await page.goto('https://app.vwo.com');
        //executes slowly
}
);

//Conditional skip

test.skip('Conditional',  async({page,browserName}) => {
    
    test.skip(browserName=== 'firefox','Not supported in Firefox');

    await page.goto('https://app.vwo.com');
        //conditional skipped
}
)