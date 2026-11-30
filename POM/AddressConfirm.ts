import {Page, Locator} from "@playwright/test"

class AddressConfirm{

    radio3: Locator

    proceedbtn : Locator

    constructor(page : Page){
        this.page = page

        this.radio3 = page.locator('//*[@id="193566"]')

        this.proceedbtn = page.locator('//*[@id="root"]/div[4]/div[3]/button')

    }
}