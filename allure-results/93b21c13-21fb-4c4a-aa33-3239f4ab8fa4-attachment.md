# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TestSuite_Regression.spec.ts >> Regression Test Suite >> @TC001 - Login and Logout
- Location: tests\TestSuite_Regression.spec.ts:5:5

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://sureshitacademy.in/hrms/login.php
Call log:
  - navigating to "https://sureshitacademy.in/hrms/login.php", waiting until "load"

```

# Test source

```ts
  1  | //*To provide reusable functions/methods releted to whole project
  2  | 
  3  | import {global} from "./Global";
  4  | export class general extends global{
  5  |     //re-usable functions/methods releted to whole application
  6  |     //user-defined method
  7  |     async openApplication() {
> 8  |         await this.page.goto(this.url);
     |                         ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://sureshitacademy.in/hrms/login.php
  9  |         console.log("Application Opened");
  10 |     }
  11 |     
  12 |     async login() {
  13 |         await this.page.locator(this.textbox_loginname).fill(this.username);
  14 |         await this.page.locator(this.textbox_password).fill(this.password);
  15 |         await this.page.locator(this.button_login).click();
  16 |         console.log("Login Completed"); 
  17 |     }
  18 | 
  19 |     async addNewEmployee() {
  20 |         const frame = this.page.frameLocator(this.frame_empinfo);
  21 |         await frame.locator(this.button_add).click();
  22 |         await frame.locator(this.textbox_empfirstname).fill(this.empfirstname);
  23 |         await frame.locator(this.textbox_emplastname).fill(this.emplastname);
  24 |         await frame.locator(this.button_save).click();
  25 |         console.log("New Employee Added")
  26 |     }
  27 | 
  28 |     async logout() {
  29 |         await this.page.locator(this.link_logout).click();
  30 | 
  31 |     }
  32 | }
```