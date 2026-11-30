import {Page, Locator, FrameLocator} from "@playwright/test"

class MainFile{
    // ---------------------------------------------------------
    page : Page
    wlcpg : Locator
    loginbtn : Locator
    afterlogin : Locator
    // ---------------------------------------------------------
    emailtf : Locator
    passwordtf : Locator
    submitbtn : Locator
    newloginbtn : Locator
    // -----------------------------------------------------------
    homepg : Locator
    inputtf : Locator
    search : Locator
    clickproduct : Locator
    addCart : Locator
    viewCart : Locator
    // ------------------------------------------------------------
    removeCart : Locator
    removeconf : Locator
    removeOption : Locator
    // --------------------------------------------------------------
    buyNow : Locator
    // ---------------------------------------------------------------
    deliaddrpg : Locator
    // -----------------------------------------------------------------
    newaddr : Locator
    // -----------------------------------------------------------------
    addresspg : Locator
    // ---------------------------------------------------------------------
    radio1 : Locator
    radio2 : Locator
    // -----------------------------------------------------------------
    nametf : Locator
    housetf : Locator
    streettf : Locator
    landmarktf : Locator

    countryOpt : Locator
    stateOpt : Locator
    cityOpt : Locator

    pincodetf : Locator
    phonetf : Locator

    addaddrbtn : Locator

    radio3: Locator // selecting for address

    proceedbtn : Locator

    paymentpg : Locator

    radio4 : Locator // this is for Netbanking
    proceed2 : Locator

    radio5 : Locator // this is for Cash for delivery

    netbankingpg : Locator

    bankFrame: FrameLocator
    bank1 : Locator
    bank2 : Locator
    submitbtn : Locator

    bankinglogin : Locator
    bankFrame2 : FrameLocator
    bankFrame3 : FrameLocator
//     form : Locator
    usertf : Locator
    psdtf : Locator
    subtf : Locator

    bankframe4 : FrameLocator
    amountpg : Locator
    msgbox : Locator
    sub2 : Locator
    sub3 : Locator

// --------------------------------------------------------------------------------------------------------------------------
    


    constructor(page : Page){
        this.page = page

        // Welcome Page Displayed.....
        this.wlcpg = page.locator('//h3[.="Welcome to ShoppersStack. Enjoy shopping with us."]')
        this.loginbtn = page.getByText('Login')
        this.afterlogin = page.locator('//*[@id="vertical-tabpanel-0"]/div/div/section/article/form/h5/strong')

        // Credentials to add in login shoppersstack page
        this.emailtf = page.locator('input[id="Email"]')
        this.passwordtf = page.locator('input[id=Password]')
        this.submitbtn = page.locator('button[id="submit"]')
        this.newloginbtn = page.locator('//*[@id="Login"]')

        // search the item
        this.homepg = page.locator('//*[@id="root"]/div[3]/nav/ol/li/a')
        this.inputtf = page.locator('//*[@id="search"]')
        this.search = page.locator('//*[@id="searchBtn"]')

        // viewing and adding the product
        this.clickproduct = page.locator('//*[@id="root"]/div[4]/div/div/div/div[3]')
        this.addCart = page.locator('//*[@id="Add To Cart"]')

        // viewing the cart
        this.viewCart = page.locator('//*[@id="cartIcon"]')

        // removing the cart
        this.removeCart = page.locator('//*[@id="root"]/section[2]/article/div[1]/div[1]/div/div[2]/div[3]/button')

        // remove confirmation
        this.removeconf = page.locator('body > div.MuiModal-root.MuiDialog-root.css-126xj0f > div.MuiDialog-container.MuiDialog-scrollPaper.css-ekeie0 > div > div.MuiBox-root.css-r50fnm > h3')

        // remove option
        this.removeOption = page.locator('body > div.MuiModal-root.MuiDialog-root.css-126xj0f > div.MuiDialog-container.MuiDialog-scrollPaper.css-ekeie0 > div > div.MuiDialogActions-root.MuiDialogActions-spacing.css-j84qyi > button.MuiButtonBase-root.MuiButton-root.MuiButton-text.MuiButton-textError.MuiButton-sizeMedium.MuiButton-textSizeMedium.css-1ap6el4')
        
        // buy now button
        this.buyNow = page.locator('//*[@id="buynow_fl"]')

        // delivery address page
        this.deliaddrpg = page.locator('//*[@id="root"]/div[4]/h3')
        // add new address
        this.newaddr = page.locator('//*[@id="root"]/div[4]/div[1]/a/button')

        // address page
        this.addresspg = page.locator('//*[@id="root"]/div[3]/nav/ol/li[3]/a')

        // Address Fill
        // radio
        this.radio1 = page.locator('//*[@id="Office"]')
        this.radio2 = page.locator('//*[@id="Home"]')

        this.nametf = page.locator('//*[@id="Name"]')
        this.housetf = page.locator('//*[@id="House/Office Info"]')
        this.streettf = page.locator('//*[@id="Street Info"]')
        this.landmarktf = page.locator('//*[@id="Landmark"]')

        this.countryOpt = page.locator('//select[@id="Country"]')
        this.stateOpt = page.locator('//select[@id="State"]')
        this.cityOpt = page.locator('//select[@id="City"]')

        this.pincodetf = page.locator('//*[@id="Pincode"]')
        this.phonetf = page.locator('//*[@id="Phone Number"]')

        // #addAddress::after

        this.addaddrbtn = page.locator('//*[@id="addAddress"]')
// ------------------------------------------------------------------------------------------------
// Selecting address
        this.radio3 = page.locator('//input[@id="193573"]')
// Proceed
        this.proceedbtn = page.locator('//*[@id="root"]/div[4]/div[3]/button')
// ------------------------------------------------------------------------------------------------------------
// Payment Process
        this.paymentpg = page.locator('//*[@id="root"]/div[3]/nav/ol/li[3]/a')

        this.radio4 = page.locator('//*[@id="root"]/section[2]/article/div/form/div[1]/div/label[1]/span[1]/input') // this is for Netbanking
        this.radio5 = page.locator('//*[@id="root"]/section[2]/article/div/form/div[1]/div/label[2]/span[1]/input') // this is for Cash for delivery

        this.proceed2 = page.locator('//*[@id="root"]/section[2]/article/div/form/div[3]/button')

// -----------------------------------------------------------------------------------------------------------------------

        this.netbankingpg = page.locator('//*[@id="root"]/section[2]/div[3]/div[1]/b');

        this.bankFrame = page.frameLocator('//*[@id="root"]/section[2]/div[3]/iframe')

        this.bank1 = this.bankFrame.locator('//*[@id="root"]/div[2]/form/div[1]/div/label[1]/span[1]/input') 

        this.bank2 = this.bankFrame.locator('#root > div.payment_selectBankBlock__6f3ie > form > div.MuiFormControl-root.css-13sljp9 > div > label:nth-child(2) > span.MuiButtonBase-root.MuiRadio-root.MuiRadio-colorPrimary.PrivateSwitchBase-root.MuiRadio-root.MuiRadio-colorPrimary.css-1a5icme > input') 

        this.submitbtn = this.bankFrame.locator('//*[@id="root"]/div[2]/form/div[2]/button');
// ---------------------------------------------------------------------------------------------------------------------------------

        this.bankFrame2 = page.frameLocator('//*[@id="root"]/section[2]/div[3]/iframe')
        this.bankinglogin = this.bankFrame2.locator('//*[@id="root"]/div[2]/div/div[1]/b')

        this.bankFrame3 = page.frameLocator('#root > div.payment_selectBankBlock__6f3ie > div > iframe')
        // this.form = this.bankFrame3.locator('//*[@id="root"]/section/article/form')
        
        this.usertf = this.bankFrame3.getByRole('textbox', { name: 'User ID' })
        this.psdtf = this.bankFrame3.getByRole('textbox', { name: 'Password' })
        this.subtf = this.bankFrame3.getByRole('button', { name: 'Submit' })
// ----------------------------------------------------------------------------------------------------------------------
        this.bankframe4 = page.frameLocator('//*[@id="root"]/div[2]/div/iframe')

        this.amountpg = this.bankframe4.locator('//*[@id="root"]/section/div[1]/div[1]/b')
        this.msgbox = this.bankframe4.locator('//*[@id="Transaction Message"]')
        this.sub2 = this.bankframe4.locator('//*[@id="root"]/section/form/button')
        this.sub3 = this.bankframe4.locator('//*[@id="root"]/div[2]/div[2]/div/button')

    }          
}
export default MainFile;