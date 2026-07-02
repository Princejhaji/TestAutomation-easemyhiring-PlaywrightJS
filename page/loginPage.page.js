

class loginPage{
    constructor(page){
        this.page = page
        this.emailInput = page.getByRole("textbox" , {name : "Email address"})
        this.passwordInput = page.getByRole("textbox" , {name : "Password"})
        this.loginBtn = page.getByRole("button" , {name : "Sign in"})
        this.forgetPassbtn = page.getByRole("button", {name : "Forgot your password?"})
        this.sendCodebtn = page.getByRole("button", { name: "Send Code" })
    }

    async goto(){
      await  this.page.goto(process.env.BASE_URL)
    }
}

export {loginPage}