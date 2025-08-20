import { element, by, ElementFinder } from 'protractor';

export class PrestationComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-prestation div table .btn-danger'));
    title = element.all(by.css('jhi-prestation div h2#page-heading span')).first();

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

export class PrestationUpdatePage {
    pageTitle = element(by.id('jhi-prestation-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    codeInput = element(by.id('field_code'));
    libelleInput = element(by.id('field_libelle'));
    typePrestationSelect = element(by.id('field_typePrestation'));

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

    async typePrestationSelectLastOption() {
        await this.typePrestationSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async typePrestationSelectOption(option) {
        await this.typePrestationSelect.sendKeys(option);
    }

    getTypePrestationSelect(): ElementFinder {
        return this.typePrestationSelect;
    }

    async getTypePrestationSelectedOption() {
        return this.typePrestationSelect.element(by.css('option:checked')).getText();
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

export class PrestationDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-prestation-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-prestation'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
