import {test, expect} from "@playwright/test"
import newlog3 from "../POM/MainFile"
import login3 from "../DDT/Login.json"
import prod from "../DDT/Product.json"
import addr from "../DDT/Address.json"


test("Cash on Delivery Process", async ({page}) => {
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

    // adding new address
    await expect.soft(logobj.newaddr).toBeEnabled()
    await (logobj.newaddr).click()

    // address page
    await expect(logobj.addresspg).toContainText("addressform")

    // address filling
    // radio
    // await expect.soft(logobj.radio1).toBeChecked()
    await (logobj.radio1).check()
    // await expect.soft(logobj.radio2).toBeChecked()
    await (logobj.radio2).check()

    let Name = addr.name
    let HouseNo = addr.houseNo
    let Street = addr.street
    let Landmark = addr.landmark
    let Pincode = addr.pincode
    let PhoneNo = addr.phoneNo

    await expect.soft(logobj.nametf).toBeEnabled()
    await (logobj.nametf).fill(Name)
    await expect.soft(logobj.housetf).toBeEnabled()
    await (logobj.housetf).fill(HouseNo)
    await expect.soft(logobj.streettf).toBeEnabled()
    await (logobj.streettf).fill(Street)
    await expect.soft(logobj.landmarktf).toBeEnabled()
    await (logobj.landmarktf).fill(Landmark)

    await expect.soft(logobj.countryOpt).toBeVisible()
    await (logobj.countryOpt).selectOption({value : 'India'})
    await expect.soft(logobj.stateOpt).toBeVisible()
    await (logobj.stateOpt).selectOption({value : 'Maharashtra'})
    await expect.soft(logobj.cityOpt).toBeVisible()
    await (logobj.cityOpt).selectOption({value : 'Thane'})

    await expect.soft(logobj.pincodetf).toBeEnabled()
    await (logobj.pincodetf).fill(Pincode)
    await expect.soft(logobj.phonetf).toBeEnabled()
    await (logobj.phonetf).fill(PhoneNo)

    //*[@id="addAddress"]
    
    await expect.soft(logobj.addaddrbtn).toBeEnabled()
    await (logobj.addaddrbtn).click()

    await (logobj.radio3).check()

    await expect.soft(logobj.proceedbtn).toBeEnabled()
    await (logobj.proceedbtn).click()
// ----------------------------------------------------------------------------------------------------------------------------
// Payment Page
    await expect(logobj.paymentpg).toContainText("Payment Method")
    await (logobj.radio5).check()
    await (logobj.proceed2).click()
// ----------------------------------------------------------------------------------------------------------------------------
// order confirmation

    await page.waitForTimeout(3000)
    await page.screenshot({path : "Screenshot/CashForDelivery.png"})

    




})