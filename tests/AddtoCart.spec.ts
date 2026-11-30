import {test, expect} from "@playwright/test"
import newlog1 from "../POM/MainFile"
import login1 from "../DDT/Login.json"
import prod from "../DDT/Product.json"


test("Adding to the Cart", async ({page}) => {
    let Url = login1.url
    let email = login1.email
    let psd = login1.password

    let pro = prod.Product

    let logobj = new newlog1(page)
    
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

    await page.waitForTimeout(3000)
    await page.screenshot({path : "Screenshot/AddtoCart1.png"})

})