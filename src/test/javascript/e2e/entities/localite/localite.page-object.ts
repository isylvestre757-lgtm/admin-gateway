import { element, by, ElementFinder } from 'protractor';

export class LocaliteComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-localite div table .btn-danger'));
    title = element.all(by.css('jhi-localite div h2#page-heading span')).first();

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

export class LocaliteUpdatePage {
    pageTitle = element(by.id('jhi-localite-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    codeInput = element(by.id('field_code'));
    libelleInput = element(by.id('field_libelle'));
    niveauInput = element(by.id('field_niveau'));
    insertDateInput = element(by.id('field_insertDate'));
    updateDateInput = element(by.id('field_updateDate'));
    insertUserIdInput = element(by.id('field_insertUserId'));
    updateUserIdInput = element(by.id('field_updateUserId'));
    versionInput = element(by.id('field_version'));
    ordreInput = element(by.id('field_ordre'));
    estParDefautInput = element(by.id('field_estParDefaut'));
    localiteRattachementSelect = element(by.id('field_localiteRattachement'));
    paysSelect = element(by.id('field_pays'));
    typeSelect = element(by.id('field_type'));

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

    async setNiveauInput(niveau) {
        await this.niveauInput.sendKeys(niveau);
    }

    async getNiveauInput() {
        return this.niveauInput.getAttribute('value');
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

    async localiteRattachementSelectLastOption() {
        await this.localiteRattachementSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async localiteRattachementSelectOption(option) {
        await this.localiteRattachementSelect.sendKeys(option);
    }

    getLocaliteRattachementSelect(): ElementFinder {
        return this.localiteRattachementSelect;
    }

    async getLocaliteRattachementSelectedOption() {
        return this.localiteRattachementSelect.element(by.css('option:checked')).getText();
    }

    async paysSelectLastOption() {
        await this.paysSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async paysSelectOption(option) {
        await this.paysSelect.sendKeys(option);
    }

    getPaysSelect(): ElementFinder {
        return this.paysSelect;
    }

    async getPaysSelectedOption() {
        return this.paysSelect.element(by.css('option:checked')).getText();
    }

    async typeSelectLastOption() {
        await this.typeSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async typeSelectOption(option) {
        await this.typeSelect.sendKeys(option);
    }

    getTypeSelect(): ElementFinder {
        return this.typeSelect;
    }

    async getTypeSelectedOption() {
        return this.typeSelect.element(by.css('option:checked')).getText();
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

export class LocaliteDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-localite-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-localite'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
