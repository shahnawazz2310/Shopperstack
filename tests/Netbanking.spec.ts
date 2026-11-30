import {test, expect} from "@playwright/test"
import newlog3 from "../POM/MainFile"
import login3 from "../DDT/Login.json"
import prod from "../DDT/Product.json"
import detail from "../DDT/NetBankingLogin.json"
import input from "../DDT/Message.json"


test("NetBanking Process", async ({page}) => {
    let Url = login3.url
    let email = login3.email
    let psd = login3.password

    let pro = prod.Product

    let logobj = new newlog3(page)
    
    // url
    await page.goto(Url)
    // wlc pg
    await expect(logobj.wlcpg).toHaveText("Welcome to ShoppersStack. Enjoy shopping with us.") // exact text

    // login btn
    await expect.soft(logobj.loginbtn).toBeEnabled()
    await logobj.loginbtn.click()

    // login after
    await expect.soft(logobj.afterlogin).toContainText('Shopper') //partial text

    // email
    await expect.soft(logobj.emailtf).toBeEnabled()
    await (logobj.emailtf).fill(email)

    // password
    await expect.soft(logobj.passwordtf).toBeEnabled()
    await (logobj.passwordtf).fill(psd)

    // new login
    await expect.soft(logobj.newloginbtn).toBeEnabled()
    await logobj.newloginbtn.click()

    // home btn
    await expect(logobj.homepg).toHaveText("Home")

    // input tf
    await expect.soft(logobj.inputtf).toBeEnabled()
    await (logobj.inputtf).fill(pro)
    await expect.soft(logobj.search).toBeEnabled()
    await (logobj.search).click()

    // Product viewing and adding to the cart
    await expect.soft(logobj.clickproduct).toBeEnabled()
    await (logobj.clickproduct).click()
    await expect.soft(logobj.addCart).toBeEnabled()
    await (logobj.addCart).click()

    // viewing the cart
    await expect.soft(logobj.viewCart).toBeEnabled()
    await (logobj.viewCart).click()

    // buy now
    await expect.soft(logobj.buyNow).toBeEnabled()
    await (logobj.buyNow).click()

    // delivery address pg
    await expect(logobj.deliaddrpg).toContainText("Select a delivery address")
// ----------------------------------------------------------------------------------------------------------------------------
// Selecting address
    await (logobj.radio3).check()

    await expect.soft(logobj.proceedbtn).toBeEnabled()
    await (logobj.proceedbtn).click()
// ----------------------------------------------------------------------------------------------------------------------------
// Payment Page
    await expect(logobj.paymentpg).toContainText("Payment Method")
    await (logobj.radio4).check()
    await (logobj.proceed2).click()
// ----------------------------------------------------------------------------------------------------------------------------
// Payment option

    await expect(logobj.netbankingpg).toContainText("Net Banking")
    
    await expect(logobj.bank1).toBeVisible();

    await expect(logobj.bank1).toBeEnabled();

    await logobj.bank1.check();

    await expect(logobj.bank1).toBeChecked();

    await logobj.submitbtn.click();

// ---------------------------------------------------------------------------------------------------------------------
// Net Banking Login Page

    let User = detail.userId
    let psd1 = detail.npsd

    // await expect.soft(logobj.bankinglogin).toHaveText("Net Banking Login") //page

    // await expect.soft(logobj.form).toHaveText("Net Banking Login")
    await page.locator('iframe').waitFor({ state: 'attached' });
    // console.log(await page.locator('body').innerHTML());
    console.log(await logobj.usertf.count());
    console.log(await logobj.usertf.isVisible());
    // userId
    await logobj.usertf.fill(User);

    // Password
    await logobj.psdtf.fill(psd1);

    // Submit
    await logobj.subtf.click();

// ----------------------------------------------------------------------------------------------------------------------
// Pay Amount page
    
    await logobj.sub3.click()

    await page.waitForTimeout(3000)
    await page.screenshot({path : "Screenshot/Net-Banking.png"})





    






})