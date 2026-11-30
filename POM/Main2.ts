import {Page, Locator} from "@playwright/test"

class Main2{
    
    page : Page

    wlcpg : Locator
    loginbtn : Locator
    afterlogin : Locator

    createbtn :Locator

    createpg : Locator

    fnametf : Locator
    lnametf : Locator
    radio : Locator
    phoneno : Locator
    email : Locator
    psd : Locator
    cpsd : Locator

    verify : Locator
    verify2 : Locator

    check : Locator

    submit : Locator

    emailtf : Locator
    passwordtf : Locator
    newloginbtn : Locator
    homepg : Locator

    profile : Locator
    myprofile : Locator

    select : Locator
    myprofilepg : Locator

    choose : Locator
    upload : Locator


    constructor(page : Page){
        this.page = page

        this.wlcpg = page.locator('//h3[.="Welcome to ShoppersStack. Enjoy shopping with us."]')
        this.loginbtn = page.getByText('Login')
        this.afterlogin = page.locator('//*[@id="vertical-tabpanel-0"]/div/div/section/article/form/h5/strong')

        this.createbtn = page.locator('//*[@id="Create Account"]/span[1]')

        this.createpg = page.locator('//*[@id="root"]/section[2]/div/h1')

        this.fnametf = page.locator('//*[@id="First Name"]')
        this.lnametf = page.locator('//*[@id="Last Name"]')
        this.radio = page.locator('//*[@id="Male"]')
        this.phoneno = page.locator('//*[@id="Phone Number"]')
        this.email = page.locator('//*[@id="Email Address"]')

        this.psd = page.locator('//*[@id="Password"]')
        this.verify = page.locator('//*[@id="root"]/section[2]/div/form/div[4]/div[1]/div/div/button')
        this.cpsd = page.locator('//*[@id="Confirm Password"]')
        this.verify2 = page.locator('//*[@id="root"]/section[2]/div/form/div[4]/div[2]/div/div/button')

        this.check = page.locator('//*[@id="Terms and Conditions"]')
        
        this.submit = page.locator('//*[@id="btnDisabled"]')

        this.loginbtn = page.getByText('Login')

        this.emailtf = page.locator('input[id="Email"]')
        this.passwordtf = page.locator('input[id=Password]')
        this.newloginbtn = page.locator('//*[@id="Login"]')

        // search the item
        this.homepg = page.locator('//*[@id="root"]/div[3]/nav/ol/li/a')

        this.profile = page.locator('//*[@id="root"]/section[1]/article/div[3]/div[1]/button/span[1]/div')

        this.myprofile = page.locator('//*[@id="account-menu"]/div[3]/ul/li[1]')

        this.myprofilepg = page.locator('//*[@id="root"]/div[3]/nav/ol/li[3]/a')

        this.select = page.locator('#root > section.profileBlock > div > div > div.MuiGrid-root.profile_dashboardHeader__W0rwS.css-4ps5fu > span > span > svg')

        this.choose = page.locator('body > div.MuiModal-root.css-8ndowl > div.MuiBox-root.css-18zuygp > form > div > input')

        this.upload = page.locator('body > div.MuiModal-root.css-8ndowl > div.MuiBox-root.css-18zuygp > form > button')

        
    }
}

export default Main2