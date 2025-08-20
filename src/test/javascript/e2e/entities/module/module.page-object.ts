import { element, by, ElementFinder } from 'protractor';

export class ModuleComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-module div table .btn-danger'));
    title = element.all(by.css('jhi-module div h2#page-heading span')).first();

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

export class ModuleUpdatePage {
    pageTitle = element(by.id('jhi-module-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    codeInput = element(by.id('field_code'));
    libelleInput = element(by.id('field_libelle'));
    descriptionInput = element(by.id('field_description'));
    appliSelect = element(by.id('field_appli'));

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

    async setDescriptionInput(description) {
        await this.descriptionInput.sendKeys(description);
    }

    async getDescriptionInput() {
        return this.descriptionInput.getAttribute('value');
    }

    async appliSelectLastOption() {
        await this.appliSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async appliSelectOption(option) {
        await this.appliSelect.sendKeys(option);
    }

    getAppliSelect(): ElementFinder {
        return this.appliSelect;
    }

    async getAppliSelectedOption() {
        return this.appliSelect.element(by.css('option:checked')).getText();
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

export class ModuleDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-module-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-module'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
