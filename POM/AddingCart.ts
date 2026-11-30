import {Page, Locator} from "@playwright/test"

class AddingCart{
    
    clickproduct : Locator
    addCart : Locator
    viewCart : Locator
    

    constructor(page : Page){
        this.page = page

        // viewing and adding the product
        this.clickproduct = page.locator('//*[@id="root"]/div[4]/div/div/div/div[3]')
        this.addCart = page.locator('//*[@id="Add To Cart"]')

        // viewing the cart
        this.viewCart = page.locator('//*[@id="cartIcon"]')
        
    }
}