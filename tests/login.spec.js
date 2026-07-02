import { test , expect } from "@playwright/test";
import testData from '../data/loginData.json' assert { type: 'json' }
import { loginPage } from "../page/loginPage.page";
import { configDotenv } from "dotenv"



test("Login with Valid credentials", async ({page})=>{
    const loginUtils = new loginPage(page)
    await loginUtils.goto()
    await loginUtils.emailInput.fill(process.env.EMAIL)
    await loginUtils.passwordInput.fill(process.env.PASS)
    await loginUtils.loginBtn.click()
    const heading = await page.getByRole("heading" , {name: "Master Your Interviews with AI"});
    await expect(heading).toBeVisible()
    await expect(page).toHaveURL(`${process.env.BASE_URL}interviews`)
})

for(const data of testData.invalidCases){
test(`Login with invalid credentials - ${data.testName}}`, async ({page})=>{
    const loginUtils = new loginPage(page)
    await loginUtils.goto()
    await loginUtils.emailInput.fill(data.username)
    await loginUtils.passwordInput.fill(data.password)
    await loginUtils.loginBtn.click()
    const expectedErrors = await page.getByText(data.expectedError)
    await expect(expectedErrors).toBeVisible
  
})}


test("validating forget password feature", async({page})=>{
    const loginUtils = new loginPage(page)
    await loginUtils.goto()
    await loginUtils.forgetPassbtn.click()
    await loginUtils.emailInput.fill(process.env.EMAIL)


 
    const responseForgetPass = page.waitForResponse(res => res.url().includes('/public/candidate/send-otp'))
    await loginUtils.sendCodebtn.click()
    

    const response = await responseForgetPass
    const status = response.status()
    
    console.log('API Status:', status)
    expect(status).toBe(200)

}) 