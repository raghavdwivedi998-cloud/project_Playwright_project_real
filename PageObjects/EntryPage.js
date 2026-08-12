exports.EntryPage = class EntryPage {
    constructor(page) {
        this.page = page;
        this.browseButton = page.getByRole('link', { name: 'Browse' });
    }

   async gotoURL(url) {
        await this.page.goto(url);
    }

    /*async clickBrowseButton() {
        await this.browseButton.click();
    }*/
}