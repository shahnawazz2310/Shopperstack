import {test, expect} from "@playwright/test"
import newlog2 from "../POM/MainFile"
import login2 from "../DDT/Login.json"
import prod from "../DDT/Product.json"


test("Removing from the Cart", async ({page}) => {
    let Url = login2.url
    let email = login2.email
    let psd = login2.password

    let pro = prod.Product

    let logobj = new newlog2(page)
    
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

    // ------------------------------------------------------------------------------------------------------------------------
    // removing the cart
    await expect.soft(logobj.removeCart).toBeEnabled()
    await (logobj.removeCart).click()

    // remove confirmation
    await expect(logobj.removeconf).toContainText("Remove Product") // exact text

    // remove option
    await expect.soft(logobj.removeOption).toBeEnabled()
    await (logobj.removeOption).click()

    await page.waitForTimeout(3000)
    await page.screenshot({path : "Screenshot/RemovetoCart.png"})

})