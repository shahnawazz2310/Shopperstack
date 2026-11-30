import {Page, Locator} from "@playwright/test"

class AddressPage{

    deliaddrpg : Locator
    // -----------------------------------------------------------------
    newaddr : Locator
    // -----------------------------------------------------------------
    addresspg : Locator

    constructor(page : Page){
        this.page = page

        // delivery address page
        this.deliaddrpg = page.locator('//*[@id="root"]/div[4]/h3')
        // add new address
        this.newaddr = page.locator('//*[@id="root"]/div[4]/div[1]/a/button')

        // address page
        this.addresspg = page.locator('//*[@id="root"]/div[3]/nav/ol/li[3]/a')
    }
}