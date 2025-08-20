import { element, by, ElementFinder } from 'protractor';

export class ServiceoffertMedicamentComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-serviceoffert-medicament div table .btn-danger'));
    title = element.all(by.css('jhi-serviceoffert-medicament div h2#page-heading span')).first();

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

export class ServiceoffertMedicamentUpdatePage {
    pageTitle = element(by.id('jhi-serviceoffert-medicament-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    serviceOffertSelect = element(by.id('field_serviceOffert'));
    medicamentSelect = element(by.id('field_medicament'));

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

    async medicamentSelectLastOption() {
        await this.medicamentSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async medicamentSelectOption(option) {
        await this.medicamentSelect.sendKeys(option);
    }

    getMedicamentSelect(): ElementFinder {
        return this.medicamentSelect;
    }

    async getMedicamentSelectedOption() {
        return this.medicamentSelect.element(by.css('option:checked')).getText();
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

export class ServiceoffertMedicamentDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-serviceoffertMedicament-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-serviceoffertMedicament'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
