import {test} from '@playwright/test';
import {general} from  '../lib/General';

test.describe('Regression Test Suite',() => {
    test('@TC001 - Login and Logout',async({page}) =>{ 
    //--Actual Test script Steps
    const obj = new general(page);
    await obj.openApplication();
    await obj.login();
    await obj.logout();   
  });
    test('Add New Employee', async ({ page }) => {
    //--Test Steps
    const obj = new general(page);
    await obj.openApplication();
    await obj.login();
    await obj.addNewEmployee();
    await obj.logout();
});

});
