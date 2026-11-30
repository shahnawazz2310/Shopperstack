import {Page, Locator} from "@playwright/test"

class SearchItem{

    homepg : Locator
    inputtf : Locator
    search : Locator

    constructor(page : Page){
        this.page = page

         // search the item
        this.homepg = page.locator('//*[@id="root"]/div[3]/nav/ol/li/a')
        this.inputtf = page.locator('//*[@id="search"]')
        this.search = page.locator('//*[@id="searchBtn"]')
    }
}