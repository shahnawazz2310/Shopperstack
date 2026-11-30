import {Page, Locator} from "@playwright/test"

class RemoveCart{

    removeCart : Locator
    removeconf : Locator
    removeOption : Locator

    constructor(page : Page){
        this.page = page
        // removing the cart
        this.removeCart = page.locator('//*[@id="root"]/section[2]/article/div[1]/div[1]/div/div[2]/div[3]/button')

        // remove confirmation
        this.removeconf = page.locator('body > div.MuiModal-root.MuiDialog-root.css-126xj0f > div.MuiDialog-container.MuiDialog-scrollPaper.css-ekeie0 > div > div.MuiBox-root.css-r50fnm > h3')

        // remove option
        this.removeOption = page.locator('body > div.MuiModal-root.MuiDialog-root.css-126xj0f > div.MuiDialog-container.MuiDialog-scrollPaper.css-ekeie0 > div > div.MuiDialogActions-root.MuiDialogActions-spacing.css-j84qyi > button.MuiButtonBase-root.MuiButton-root.MuiButton-text.MuiButton-textError.MuiButton-sizeMedium.MuiButton-textSizeMedium.css-1ap6el4')
    }
}