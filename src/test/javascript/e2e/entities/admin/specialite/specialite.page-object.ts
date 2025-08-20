import { element, by, ElementFinder } from 'protractor';

export class SpecialiteComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-specialite div table .btn-danger'));
    title = element.all(by.css('jhi-specialite div h2#page-heading span')).first();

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

export class SpecialiteUpdatePage {
    pageTitle = element(by.id('jhi-specialite-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    codeInput = element(by.id('field_code'));
    libelleInput = element(by.id('field_libelle'));
    etatSelect = element(by.id('field_etat'));
    dateCreationInput = element(by.id('field_dateCreation'));
    idUserInsertInput = element(by.id('field_idUserInsert'));
    dateLastUpdateInput = element(by.id('field_dateLastUpdate'));
    idLastUserUpdateInput = element(by.id('field_idLastUserUpdate'));
    dateDeleteInput = element(by.id('field_dateDelete'));
    idLastUserDeleteInput = element(by.id('field_idLastUserDelete'));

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

    async setEtatSelect(etat) {
        await this.etatSelect.sendKeys(etat);
    }

    async getEtatSelect() {
        return this.etatSelect.element(by.css('option:checked')).getText();
    }

    async etatSelectLastOption() {
        await this.etatSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async setDateCreationInput(dateCreation) {
        await this.dateCreationInput.sendKeys(dateCreation);
    }

    async getDateCreationInput() {
        return this.dateCreationInput.getAttribute('value');
    }

    async setIdUserInsertInput(idUserInsert) {
        await this.idUserInsertInput.sendKeys(idUserInsert);
    }

    async getIdUserInsertInput() {
        return this.idUserInsertInput.getAttribute('value');
    }

    async setDateLastUpdateInput(dateLastUpdate) {
        await this.dateLastUpdateInput.sendKeys(dateLastUpdate);
    }

    async getDateLastUpdateInput() {
        return this.dateLastUpdateInput.getAttribute('value');
    }

    async setIdLastUserUpdateInput(idLastUserUpdate) {
        await this.idLastUserUpdateInput.sendKeys(idLastUserUpdate);
    }

    async getIdLastUserUpdateInput() {
        return this.idLastUserUpdateInput.getAttribute('value');
    }

    async setDateDeleteInput(dateDelete) {
        await this.dateDeleteInput.sendKeys(dateDelete);
    }

    async getDateDeleteInput() {
        return this.dateDeleteInput.getAttribute('value');
    }

    async setIdLastUserDeleteInput(idLastUserDelete) {
        await this.idLastUserDeleteInput.sendKeys(idLastUserDelete);
    }

    async getIdLastUserDeleteInput() {
        return this.idLastUserDeleteInput.getAttribute('value');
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

export class SpecialiteDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-specialite-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-specialite'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
