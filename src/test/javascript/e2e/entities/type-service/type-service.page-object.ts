import { element, by, ElementFinder } from 'protractor';

export class TypeServiceComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-type-service div table .btn-danger'));
    title = element.all(by.css('jhi-type-service div h2#page-heading span')).first();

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

export class TypeServiceUpdatePage {
    pageTitle = element(by.id('jhi-type-service-heading'));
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

    async setCategorieSelect(categorie) {
        await this.categorieSelect.sendKeys(categorie);
    }

    async getCategorieSelect() {
        return this.categorieSelect.element(by.css('option:checked')).getText();
    }

    async categorieSelectLastOption() {
        await this.categorieSelect
            .all(by.tagName('option'))
            .last()
            .click();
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

export class TypeServiceDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-typeService-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-typeService'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
