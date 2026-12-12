//*To pprovide test data & objects/element releted to whole object
import {Page} from '@playwright/test';

export class global{

    constructor(public page: Page) {   ///Automatically  executed when object reference is created
        this.page=page;
    }
//***************Test Data*****************/
public url:string = 'https://sureshitacademy.in/hrms/login.php';
public username:string = "sureshit";
public password:string = "sureshit";
public empfirstname:string = "subhashree";
public emplastname:string = "nayak"

//***************Objects/Elements*****************/
public textbox_loginname : string = "//input[@name='txtUserName']";
public textbox_password : string = "//input[@name='txtPassword']";
public button_login : string = "//input[@name='Submit']";
public frame_empinfo : string = "//iframe[@id='rightMenu']";
public button_add : string = "//input[@value='Add']";
public textbox_empfirstname : string = "//input[@name='txtEmpFirstName']";
public textbox_emplastname : string = "//input[@name='txtEmpLastName']";
public button_save : string = "//input[@value='Save']";
public link_logout : string = "//a[text()='Logout']";
}