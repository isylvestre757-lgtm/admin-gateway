import { element, by, ElementFinder } from 'protractor';

export class SpecialitePrestataireComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-specialite-prestataire div table .btn-danger'));
    title = element.all(by.css('jhi-specialite-prestataire div h2#page-heading span')).first();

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

export class SpecialitePrestataireUpdatePage {
    pageTitle = element(by.id('jhi-specialite-prestataire-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    etatSelect = element(by.id('field_etat'));
    dateCreationInput = element(by.id('field_dateCreation'));
    idUserInsertInput = element(by.id('field_idUserInsert'));
    dateLastUpdateInput = element(by.id('field_dateLastUpdate'));
    idLastUserUpdateInput = element(by.id('field_idLastUserUpdate'));
    specialiteSelect = element(by.id('field_specialite'));
    prestataireSelect = element(by.id('field_prestataire'));

    async getPageTitle() {
        return this.pageTitle.getText();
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

    async specialiteSelectLastOption() {
        await this.specialiteSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async specialiteSelectOption(option) {
        await this.specialiteSelect.sendKeys(option);
    }

    getSpecialiteSelect(): ElementFinder {
        return this.specialiteSelect;
    }

    async getSpecialiteSelectedOption() {
        return this.specialiteSelect.element(by.css('option:checked')).getText();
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

export class SpecialitePrestataireDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-specialitePrestataire-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-specialitePrestataire'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
