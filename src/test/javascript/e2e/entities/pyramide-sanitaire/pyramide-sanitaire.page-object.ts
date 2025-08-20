import { element, by, ElementFinder } from 'protractor';

export class PyramideSanitaireComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-pyramide-sanitaire div table .btn-danger'));
    title = element.all(by.css('jhi-pyramide-sanitaire div h2#page-heading span')).first();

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

export class PyramideSanitaireUpdatePage {
    pageTitle = element(by.id('jhi-pyramide-sanitaire-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    codeInput = element(by.id('field_code'));
    libelleInput = element(by.id('field_libelle'));
    contactNomInput = element(by.id('field_contactNom'));
    contactTelephoneInput = element(by.id('field_contactTelephone'));
    contactEmailInput = element(by.id('field_contactEmail'));
    adresseStructureInput = element(by.id('field_adresseStructure'));
    telephoneStructureInput = element(by.id('field_telephoneStructure'));
    emailStructureInput = element(by.id('field_emailStructure'));
    niveauSelect = element(by.id('field_niveau'));
    pyramideSanitaireSelect = element(by.id('field_pyramideSanitaire'));
    regionSelect = element(by.id('field_region'));
    departementSelect = element(by.id('field_departement'));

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

    async setContactNomInput(contactNom) {
        await this.contactNomInput.sendKeys(contactNom);
    }

    async getContactNomInput() {
        return this.contactNomInput.getAttribute('value');
    }

    async setContactTelephoneInput(contactTelephone) {
        await this.contactTelephoneInput.sendKeys(contactTelephone);
    }

    async getContactTelephoneInput() {
        return this.contactTelephoneInput.getAttribute('value');
    }

    async setContactEmailInput(contactEmail) {
        await this.contactEmailInput.sendKeys(contactEmail);
    }

    async getContactEmailInput() {
        return this.contactEmailInput.getAttribute('value');
    }

    async setAdresseStructureInput(adresseStructure) {
        await this.adresseStructureInput.sendKeys(adresseStructure);
    }

    async getAdresseStructureInput() {
        return this.adresseStructureInput.getAttribute('value');
    }

    async setTelephoneStructureInput(telephoneStructure) {
        await this.telephoneStructureInput.sendKeys(telephoneStructure);
    }

    async getTelephoneStructureInput() {
        return this.telephoneStructureInput.getAttribute('value');
    }

    async setEmailStructureInput(emailStructure) {
        await this.emailStructureInput.sendKeys(emailStructure);
    }

    async getEmailStructureInput() {
        return this.emailStructureInput.getAttribute('value');
    }

    async niveauSelectLastOption() {
        await this.niveauSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async niveauSelectOption(option) {
        await this.niveauSelect.sendKeys(option);
    }

    getNiveauSelect(): ElementFinder {
        return this.niveauSelect;
    }

    async getNiveauSelectedOption() {
        return this.niveauSelect.element(by.css('option:checked')).getText();
    }

    async pyramideSanitaireSelectLastOption() {
        await this.pyramideSanitaireSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async pyramideSanitaireSelectOption(option) {
        await this.pyramideSanitaireSelect.sendKeys(option);
    }

    getPyramideSanitaireSelect(): ElementFinder {
        return this.pyramideSanitaireSelect;
    }

    async getPyramideSanitaireSelectedOption() {
        return this.pyramideSanitaireSelect.element(by.css('option:checked')).getText();
    }

    async regionSelectLastOption() {
        await this.regionSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async regionSelectOption(option) {
        await this.regionSelect.sendKeys(option);
    }

    getRegionSelect(): ElementFinder {
        return this.regionSelect;
    }

    async getRegionSelectedOption() {
        return this.regionSelect.element(by.css('option:checked')).getText();
    }

    async departementSelectLastOption() {
        await this.departementSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async departementSelectOption(option) {
        await this.departementSelect.sendKeys(option);
    }

    getDepartementSelect(): ElementFinder {
        return this.departementSelect;
    }

    async getDepartementSelectedOption() {
        return this.departementSelect.element(by.css('option:checked')).getText();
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

export class PyramideSanitaireDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-pyramideSanitaire-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-pyramideSanitaire'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
