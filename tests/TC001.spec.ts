//* To actual automation script

import {test} from '@playwright/test';
import {general} from '../lib/General';

test('@Smoke_TC001 - Login and Logout',async({page}) =>{ 
    //--Actual Test script Steps
    const obj = new general(page);
    await obj.openApplication();
    await obj.login();
    await obj.logout();
    conole.log("Test Exeecution Completeed")
});
