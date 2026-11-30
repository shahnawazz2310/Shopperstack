import {Page, Locator} from "@playwright/test"

class BuyNow{

    buyNow : Locator

    constructor(page : Page){
        this.page = page

         // buy now button
        this.buyNow = page.locator('//*[@id="buynow_fl"]')
    }
}