import { element, by, ElementFinder } from 'protractor';

export class ModePaiementComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-mode-paiement div table .btn-danger'));
    title = element.all(by.css('jhi-mode-paiement div h2#page-heading span')).first();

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

export class ModePaiementUpdatePage {
    pageTitle = element(by.id('jhi-mode-paiement-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    codeInput = element(by.id('field_code'));
    nameInput = element(by.id('field_name'));
    parametresInput = element(by.id('field_parametres'));
    partenaireSelect = element(by.id('field_partenaire'));

    async getPageTitle() {
        return this.pageTitle.getText();
    }

    async setCodeInput(code) {
        await this.codeInput.sendKeys(code);
    }

    async getCodeInput() {
        return this.codeInput.getAttribute('value');
    }

    async setNameInput(name) {
        await this.nameInput.sendKeys(name);
    }

    async getNameInput() {
        return this.nameInput.getAttribute('value');
    }

    async setParametresInput(parametres) {
        await this.parametresInput.sendKeys(parametres);
    }

    async getParametresInput() {
        return this.parametresInput.getAttribute('value');
    }

    async partenaireSelectLastOption() {
        await this.partenaireSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async partenaireSelectOption(option) {
        await this.partenaireSelect.sendKeys(option);
    }

    getPartenaireSelect(): ElementFinder {
        return this.partenaireSelect;
    }

    async getPartenaireSelectedOption() {
        return this.partenaireSelect.element(by.css('option:checked')).getText();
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

export class ModePaiementDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-modePaiement-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-modePaiement'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
