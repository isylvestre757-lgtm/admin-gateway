import { element, by, ElementFinder } from 'protractor';

export class ServiceOffertComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-service-offert div table .btn-danger'));
    title = element.all(by.css('jhi-service-offert div h2#page-heading span')).first();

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

export class ServiceOffertUpdatePage {
    pageTitle = element(by.id('jhi-service-offert-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    codeInput = element(by.id('field_code'));
    libelleInput = element(by.id('field_libelle'));
    typeServiceSelect = element(by.id('field_typeService'));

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

    async typeServiceSelectLastOption() {
        await this.typeServiceSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async typeServiceSelectOption(option) {
        await this.typeServiceSelect.sendKeys(option);
    }

    getTypeServiceSelect(): ElementFinder {
        return this.typeServiceSelect;
    }

    async getTypeServiceSelectedOption() {
        return this.typeServiceSelect.element(by.css('option:checked')).getText();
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

export class ServiceOffertDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-serviceOffert-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-serviceOffert'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
