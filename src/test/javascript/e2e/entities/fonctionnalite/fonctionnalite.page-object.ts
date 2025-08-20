import { element, by, ElementFinder } from 'protractor';

export class FonctionnaliteComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-fonctionnalite div table .btn-danger'));
    title = element.all(by.css('jhi-fonctionnalite div h2#page-heading span')).first();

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

export class FonctionnaliteUpdatePage {
    pageTitle = element(by.id('jhi-fonctionnalite-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    codeInput = element(by.id('field_code'));
    libelleInput = element(by.id('field_libelle'));
    descriptionInput = element(by.id('field_description'));
    moduleSelect = element(by.id('field_module'));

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

    async moduleSelectLastOption() {
        await this.moduleSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async moduleSelectOption(option) {
        await this.moduleSelect.sendKeys(option);
    }

    getModuleSelect(): ElementFinder {
        return this.moduleSelect;
    }

    async getModuleSelectedOption() {
        return this.moduleSelect.element(by.css('option:checked')).getText();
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

export class FonctionnaliteDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-fonctionnalite-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-fonctionnalite'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
