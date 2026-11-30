import {test, expect} from "@playwright/test"
import mai from "../POM/Main2"
import link from "../DDT/URL.json"
import detail from "../DDT/CreateAccount.json"
import login from "../DDT/NewLogin.json"
import path from "node:path"

test("Creating Profile", async ({page, context}) => {
    let Url = link.url

    let fname = detail.firstname
    let lname = detail.lastname
    let pno = detail.phoneno
    let email = detail.email
    let psd = detail.password
    let cpsd = detail.confpassword

    let emailtf = login.email
    let password = login.password

    let logobj = new mai(page)

    // url
    await page.goto(Url)
    // wlc pg
    await expect(logobj.wlcpg).toHaveText("Welcome to ShoppersStack. Enjoy shopping with us.") // exact text

    // login btn
    await expect.soft(logobj.loginbtn).toBeEnabled()
    await logobj.loginbtn.click()

    // login after
    await expect.soft(logobj.afterlogin).toContainText('Shopper') //partial text

    // // creating account
    // await expect.soft(logobj.createbtn).toBeEnabled()
    // await logobj.createbtn.click()

    // // create pg
    // await expect.soft(logobj.createpg).toContainText('Create Your Profile')

    // // entering details
    // await expect.soft(logobj.fnametf).toBeEnabled()
    // await (logobj.fnametf).fill(fname)

    // await expect.soft(logobj.lnametf).toBeEnabled()
    // await (logobj.lnametf).fill(lname)

    // await (logobj.radio).check()

    // await expect.soft(logobj.phoneno).toBeEnabled()
    // await (logobj.phoneno).fill(pno)

    // await expect.soft(logobj.email).toBeEnabled()
    // await (logobj.email).fill(email)

    // await (logobj.verify).click()

    // await expect.soft(logobj.psd).toBeEnabled()
    // await (logobj.psd).fill(psd)

    // await (logobj.verify2).click()

    // await expect.soft(logobj.cpsd).toBeEnabled()
    // await (logobj.cpsd).fill(cpsd)

    // await (logobj.check).click()

    // await expect.soft(logobj.submit).toBeEnabled()
    // await (logobj.submit).click()

    // // login btn
    // await expect.soft(logobj.loginbtn).toBeEnabled()
    // await logobj.loginbtn.click()

    // email
    await expect.soft(logobj.emailtf).toBeEnabled()
    await (logobj.emailtf).fill(emailtf)

    // password
    await expect.soft(logobj.passwordtf).toBeEnabled()
    await (logobj.passwordtf).fill(password)

    // new login
    await expect.soft(logobj.newloginbtn).toBeEnabled()
    await logobj.newloginbtn.click()

    // home btn
    await expect(logobj.homepg).toHaveText("Home")

    await expect.soft(logobj.profile).toBeEnabled()
    await logobj.profile.click()

    await expect.soft(logobj.myprofile).toBeEnabled()
    await logobj.myprofile.click()

    await expect(logobj.myprofilepg).toHaveText("My Profile")

    await expect.soft(logobj.select).toBeEnabled()
    await logobj.select.click()

    const [fileChooser] = await Promise.all([
        page.waitForEvent('filechooser'),
        logobj.choose.click()
    ]);

    await fileChooser.setFiles('C:/Users/shahnawaz ansari/OneDrive/Desktop/Shoppersstack_Playwright_Project/Images/avatar.jpeg')

    await (logobj.upload).click()

    await page.waitForTimeout(3000)
    await page.screenshot({path : "Screenshot/PicChange.png"})









})