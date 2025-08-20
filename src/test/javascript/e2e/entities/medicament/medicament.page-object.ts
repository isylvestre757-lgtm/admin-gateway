import { element, by, ElementFinder } from 'protractor';

export class MedicamentComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-medicament div table .btn-danger'));
    title = element.all(by.css('jhi-medicament div h2#page-heading span')).first();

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

export class MedicamentUpdatePage {
    pageTitle = element(by.id('jhi-medicament-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    codeInput = element(by.id('field_code'));
    libelleInput = element(by.id('field_libelle'));
    nomenclatureSelect = element(by.id('field_nomenclature'));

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

    async nomenclatureSelectLastOption() {
        await this.nomenclatureSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async nomenclatureSelectOption(option) {
        await this.nomenclatureSelect.sendKeys(option);
    }

    getNomenclatureSelect(): ElementFinder {
        return this.nomenclatureSelect;
    }

    async getNomenclatureSelectedOption() {
        return this.nomenclatureSelect.element(by.css('option:checked')).getText();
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

export class MedicamentDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-medicament-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-medicament'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
