import { element, by, ElementFinder } from 'protractor';

export class ServiceoffertPrestationComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-serviceoffert-prestation div table .btn-danger'));
    title = element.all(by.css('jhi-serviceoffert-prestation div h2#page-heading span')).first();

    async clickOnCreateButton() {
        await this.createButton.click();
    }

    async clickOnLastDeleteButton() {
        await this.deleteButtons.last().click();
    }

    async countDeleteButtons() {
        return this.deleteButtons.count();
    }

    async getTitle() {
        return this.title.getText();
    }
}

export class ServiceoffertPrestationUpdatePage {
    pageTitle = element(by.id('jhi-serviceoffert-prestation-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    serviceOffertSelect = element(by.id('field_serviceOffert'));
    prestationSelect = element(by.id('field_prestation'));

    async getPageTitle() {
        return this.pageTitle.getText();
    }

    async serviceOffertSelectLastOption() {
        await this.serviceOffertSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async serviceOffertSelectOption(option) {
        await this.serviceOffertSelect.sendKeys(option);
    }

    getServiceOffertSelect(): ElementFinder {
        return this.serviceOffertSelect;
    }

    async getServiceOffertSelectedOption() {
        return this.serviceOffertSelect.element(by.css('option:checked')).getText();
    }

    async prestationSelectLastOption() {
        await this.prestationSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async prestationSelectOption(option) {
        await this.prestationSelect.sendKeys(option);
    }

    getPrestationSelect(): ElementFinder {
        return this.prestationSelect;
    }

    async getPrestationSelectedOption() {
        return this.prestationSelect.element(by.css('option:checked')).getText();
    }

    async save() {
        await this.saveButton.click();
    }

    async cancel() {
        await this.cancelButton.click();
    }

    getSaveButton(): ElementFinder {
        return this.saveButton;
    }
}

export class ServiceoffertPrestationDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-serviceoffertPrestation-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-serviceoffertPrestation'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
