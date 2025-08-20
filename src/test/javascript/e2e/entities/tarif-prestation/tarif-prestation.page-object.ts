import { element, by, ElementFinder } from 'protractor';

export class TarifPrestationComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-tarif-prestation div table .btn-danger'));
    title = element.all(by.css('jhi-tarif-prestation div h2#page-heading span')).first();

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

export class TarifPrestationUpdatePage {
    pageTitle = element(by.id('jhi-tarif-prestation-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    tarifSelect = element(by.id('field_tarif'));
    prestationSelect = element(by.id('field_prestation'));

    async getPageTitle() {
        return this.pageTitle.getText();
    }

    async tarifSelectLastOption() {
        await this.tarifSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async tarifSelectOption(option) {
        await this.tarifSelect.sendKeys(option);
    }

    getTarifSelect(): ElementFinder {
        return this.tarifSelect;
    }

    async getTarifSelectedOption() {
        return this.tarifSelect.element(by.css('option:checked')).getText();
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

export class TarifPrestationDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-tarifPrestation-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-tarifPrestation'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
