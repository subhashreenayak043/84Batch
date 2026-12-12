import {test} from "@playwright/test";
import {general} from "../lib/General";

test('@Regression_Add New Employee', async ({ page }) => {
    //--Test Steps
    const obj = new general(page);
    await obj.openApplication();
    await obj.login();
    await obj.addNewEmployee();
    await obj.logout();

});

