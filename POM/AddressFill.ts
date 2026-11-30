import {Page, Locator} from "@playwright/test"

class AddressFill{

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

    constructor(page : Page){
        this.page = page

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
    }
}