import { element, by, ElementFinder } from 'protractor';

export class TypeLocaliteComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-type-localite div table .btn-danger'));
    title = element.all(by.css('jhi-type-localite div h2#page-heading span')).first();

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

export class TypeLocaliteUpdatePage {
    pageTitle = element(by.id('jhi-type-localite-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    codeInput = element(by.id('field_code'));
    libelleInput = element(by.id('field_libelle'));
    insertDateInput = element(by.id('field_insertDate'));
    updateDateInput = element(by.id('field_updateDate'));
    insertUserIdInput = element(by.id('field_insertUserId'));
    updateUserIdInput = element(by.id('field_updateUserId'));
    versionInput = element(by.id('field_version'));
    ordreInput = element(by.id('field_ordre'));
    estParDefautInput = element(by.id('field_estParDefaut'));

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

    async setInsertDateInput(insertDate) {
        await this.insertDateInput.sendKeys(insertDate);
    }

    async getInsertDateInput() {
        return this.insertDateInput.getAttribute('value');
    }

    async setUpdateDateInput(updateDate) {
        await this.updateDateInput.sendKeys(updateDate);
    }

    async getUpdateDateInput() {
        return this.updateDateInput.getAttribute('value');
    }

    async setInsertUserIdInput(insertUserId) {
        await this.insertUserIdInput.sendKeys(insertUserId);
    }

    async getInsertUserIdInput() {
        return this.insertUserIdInput.getAttribute('value');
    }

    async setUpdateUserIdInput(updateUserId) {
        await this.updateUserIdInput.sendKeys(updateUserId);
    }

    async getUpdateUserIdInput() {
        return this.updateUserIdInput.getAttribute('value');
    }

    async setVersionInput(version) {
        await this.versionInput.sendKeys(version);
    }

    async getVersionInput() {
        return this.versionInput.getAttribute('value');
    }

    async setOrdreInput(ordre) {
        await this.ordreInput.sendKeys(ordre);
    }

    async getOrdreInput() {
        return this.ordreInput.getAttribute('value');
    }

    getEstParDefautInput() {
        return this.estParDefautInput;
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

export class TypeLocaliteDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-typeLocalite-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-typeLocalite'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
