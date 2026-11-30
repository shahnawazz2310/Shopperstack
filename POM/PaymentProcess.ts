import {Page, Locator} from "@playwright/test"

class PaymentProcess{

    paymentpg : Locator

    radio4 : Locator
    proceed2 : Locator

    radio5 : Locator
    submit : Locator
    

    constructor(page : Page){
        this.page = page

        this.paymentpg = page.locator('//*[@id="root"]/div[3]/nav/ol/li[3]/a')

        this.radio4 = page.locator('//*[@id="root"]/section[2]/article/div/form/div[1]/div/label[1]/span[1]/input')

        this.proceed2 = page.locator('//*[@id="root"]/section[2]/article/div/form/div[3]/button')

        this.radio5 = page.locator('//*[@id="root"]/div[2]/form/div[1]/div/label[1]/span[1]/input')

        this.submit = page.locator('//*[@id="root"]/div[2]/form/div[2]/button')
    }
}