const { expect } = require("@playwright/test0");

export.LoginPage = class LoginPage{
    constructor (page){
        this.page =page;
        this.usernameInput="email";
        this.logOut='//button[@id="logout"]';
        this.loginValidation = '//p[contains(text(),"Click on any contact")]'
    }
}