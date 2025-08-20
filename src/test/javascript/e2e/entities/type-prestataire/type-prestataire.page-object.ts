import { element, by, ElementFinder } from 'protractor';

export class TypePrestataireComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-type-prestataire div table .btn-danger'));
    title = element.all(by.css('jhi-type-prestataire div h2#page-heading span')).first();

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

export class TypePrestataireUpdatePage {
    pageTitle = element(by.id('jhi-type-prestataire-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    codeInput = element(by.id('field_code'));
    libelleInput = element(by.id('field_libelle'));
    tableValeurSelect = element(by.id('field_tableValeur'));

    async getPageTitle() {
        return this.pageTitle.getText();
    }

    async setCodeInput(code) {
        await this.codeInput.sendKeys(code);
    }

    async getCodeInput() {
        return this.codeInput.getAttribute('value');
    }

    async setLibelleInput(libelle) {
        await this.libelleInput.sendKeys(libelle);
    }

    async getLibelleInput() {
        return this.libelleInput.getAttribute('value');
    }

    async tableValeurSelectLastOption() {
        await this.tableValeurSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async tableValeurSelectOption(option) {
        await this.tableValeurSelect.sendKeys(option);
    }

    getTableValeurSelect(): ElementFinder {
        return this.tableValeurSelect;
    }

    async getTableValeurSelectedOption() {
        return this.tableValeurSelect.element(by.css('option:checked')).getText();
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

export class TypePrestataireDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-typePrestataire-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-typePrestataire'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
