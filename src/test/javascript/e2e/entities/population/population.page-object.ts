import { element, by, ElementFinder } from 'protractor';

export class PopulationComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-population div table .btn-danger'));
    title = element.all(by.css('jhi-population div h2#page-heading span')).first();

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

export class PopulationUpdatePage {
    pageTitle = element(by.id('jhi-population-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    dateInsertInput = element(by.id('field_dateInsert'));
    dateUpdateInput = element(by.id('field_dateUpdate'));
    userInsertInput = element(by.id('field_userInsert'));
    userUpdateInput = element(by.id('field_userUpdate'));
    versionInput = element(by.id('field_version'));
    nbHommeInput = element(by.id('field_nbHomme'));
    nbFemmeInput = element(by.id('field_nbFemme'));
    nbTotalInput = element(by.id('field_nbTotal'));
    populCibleInput = element(by.id('field_populCible'));
    anneeRecensementInput = element(by.id('field_anneeRecensement'));
    localiteSelect = element(by.id('field_localite'));
    zoneGeographiqueSelect = element(by.id('field_zoneGeographique'));

    async getPageTitle() {
        return this.pageTitle.getText();
    }

    async setDateInsertInput(dateInsert) {
        await this.dateInsertInput.sendKeys(dateInsert);
    }

    async getDateInsertInput() {
        return this.dateInsertInput.getAttribute('value');
    }

    async setDateUpdateInput(dateUpdate) {
        await this.dateUpdateInput.sendKeys(dateUpdate);
    }

    async getDateUpdateInput() {
        return this.dateUpdateInput.getAttribute('value');
    }

    async setUserInsertInput(userInsert) {
        await this.userInsertInput.sendKeys(userInsert);
    }

    async getUserInsertInput() {
        return this.userInsertInput.getAttribute('value');
    }

    async setUserUpdateInput(userUpdate) {
        await this.userUpdateInput.sendKeys(userUpdate);
    }

    async getUserUpdateInput() {
        return this.userUpdateInput.getAttribute('value');
    }

    async setVersionInput(version) {
        await this.versionInput.sendKeys(version);
    }

    async getVersionInput() {
        return this.versionInput.getAttribute('value');
    }

    async setNbHommeInput(nbHomme) {
        await this.nbHommeInput.sendKeys(nbHomme);
    }

    async getNbHommeInput() {
        return this.nbHommeInput.getAttribute('value');
    }

    async setNbFemmeInput(nbFemme) {
        await this.nbFemmeInput.sendKeys(nbFemme);
    }

    async getNbFemmeInput() {
        return this.nbFemmeInput.getAttribute('value');
    }

    async setNbTotalInput(nbTotal) {
        await this.nbTotalInput.sendKeys(nbTotal);
    }

    async getNbTotalInput() {
        return this.nbTotalInput.getAttribute('value');
    }

    async setPopulCibleInput(populCible) {
        await this.populCibleInput.sendKeys(populCible);
    }

    async getPopulCibleInput() {
        return this.populCibleInput.getAttribute('value');
    }

    async setAnneeRecensementInput(anneeRecensement) {
        await this.anneeRecensementInput.sendKeys(anneeRecensement);
    }

    async getAnneeRecensementInput() {
        return this.anneeRecensementInput.getAttribute('value');
    }

    async localiteSelectLastOption() {
        await this.localiteSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async localiteSelectOption(option) {
        await this.localiteSelect.sendKeys(option);
    }

    getLocaliteSelect(): ElementFinder {
        return this.localiteSelect;
    }

    async getLocaliteSelectedOption() {
        return this.localiteSelect.element(by.css('option:checked')).getText();
    }

    async zoneGeographiqueSelectLastOption() {
        await this.zoneGeographiqueSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async zoneGeographiqueSelectOption(option) {
        await this.zoneGeographiqueSelect.sendKeys(option);
    }

    getZoneGeographiqueSelect(): ElementFinder {
        return this.zoneGeographiqueSelect;
    }

    async getZoneGeographiqueSelectedOption() {
        return this.zoneGeographiqueSelect.element(by.css('option:checked')).getText();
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

export class PopulationDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-population-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-population'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
