import { element, by, ElementFinder } from 'protractor';

export class TypePrestationComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-type-prestation div table .btn-danger'));
    title = element.all(by.css('jhi-type-prestation div h2#page-heading span')).first();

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

export class TypePrestationUpdatePage {
    pageTitle = element(by.id('jhi-type-prestation-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    codeInput = element(by.id('field_code'));
    libelleInput = element(by.id('field_libelle'));
    categorieSelect = element(by.id('field_categorie'));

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

    async categorieSelectLastOption() {
        await this.categorieSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async categorieSelectOption(option) {
        await this.categorieSelect.sendKeys(option);
    }

    getCategorieSelect(): ElementFinder {
        return this.categorieSelect;
    }

    async getCategorieSelectedOption() {
        return this.categorieSelect.element(by.css('option:checked')).getText();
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

export class TypePrestationDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-typePrestation-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-typePrestation'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
