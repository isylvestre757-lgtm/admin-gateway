import { element, by, ElementFinder } from 'protractor';

export class PointFacturationComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-point-facturation div table .btn-danger'));
    title = element.all(by.css('jhi-point-facturation div h2#page-heading span')).first();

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

export class PointFacturationUpdatePage {
    pageTitle = element(by.id('jhi-point-facturation-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    codeInput = element(by.id('field_code'));
    libelleInput = element(by.id('field_libelle'));
    prestataireSelect = element(by.id('field_prestataire'));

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

    async prestataireSelectLastOption() {
        await this.prestataireSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async prestataireSelectOption(option) {
        await this.prestataireSelect.sendKeys(option);
    }

    getPrestataireSelect(): ElementFinder {
        return this.prestataireSelect;
    }

    async getPrestataireSelectedOption() {
        return this.prestataireSelect.element(by.css('option:checked')).getText();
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

export class PointFacturationDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-pointFacturation-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-pointFacturation'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
