import { element, by, ElementFinder } from 'protractor';

export class PrestataireComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-prestataire div table .btn-danger'));
    title = element.all(by.css('jhi-prestataire div h2#page-heading span')).first();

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

export class PrestataireUpdatePage {
    pageTitle = element(by.id('jhi-prestataire-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    codeInput = element(by.id('field_code'));
    libelleInput = element(by.id('field_libelle'));
    contactEmailInput = element(by.id('field_contactEmail'));
    sigleInput = element(by.id('field_sigle'));
    adresseInput = element(by.id('field_adresse'));
    telephoneInput = element(by.id('field_telephone'));
    faxInput = element(by.id('field_fax'));
    emailInput = element(by.id('field_email'));
    sitWebInput = element(by.id('field_sitWeb'));
    horaireInput = element(by.id('field_horaire'));
    latitudeInput = element(by.id('field_latitude'));
    longitudeInput = element(by.id('field_longitude'));
    precisionInput = element(by.id('field_precision'));
    altitudeInput = element(by.id('field_altitude'));
    contactNomInput = element(by.id('field_contactNom'));
    modePrestataireSelect = element(by.id('field_modePrestataire'));
    regionSelect = element(by.id('field_region'));
    departementSelect = element(by.id('field_departement'));
    communeSelect = element(by.id('field_commune'));
    typePrestataireSelect = element(by.id('field_typePrestataire'));
    pyramideSanitaireSelect = element(by.id('field_pyramideSanitaire'));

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

    async setContactEmailInput(contactEmail) {
        await this.contactEmailInput.sendKeys(contactEmail);
    }

    async getContactEmailInput() {
        return this.contactEmailInput.getAttribute('value');
    }

    async setSigleInput(sigle) {
        await this.sigleInput.sendKeys(sigle);
    }

    async getSigleInput() {
        return this.sigleInput.getAttribute('value');
    }

    async setAdresseInput(adresse) {
        await this.adresseInput.sendKeys(adresse);
    }

    async getAdresseInput() {
        return this.adresseInput.getAttribute('value');
    }

    async setTelephoneInput(telephone) {
        await this.telephoneInput.sendKeys(telephone);
    }

    async getTelephoneInput() {
        return this.telephoneInput.getAttribute('value');
    }

    async setFaxInput(fax) {
        await this.faxInput.sendKeys(fax);
    }

    async getFaxInput() {
        return this.faxInput.getAttribute('value');
    }

    async setEmailInput(email) {
        await this.emailInput.sendKeys(email);
    }

    async getEmailInput() {
        return this.emailInput.getAttribute('value');
    }

    async setSitWebInput(sitWeb) {
        await this.sitWebInput.sendKeys(sitWeb);
    }

    async getSitWebInput() {
        return this.sitWebInput.getAttribute('value');
    }

    async setHoraireInput(horaire) {
        await this.horaireInput.sendKeys(horaire);
    }

    async getHoraireInput() {
        return this.horaireInput.getAttribute('value');
    }

    async setLatitudeInput(latitude) {
        await this.latitudeInput.sendKeys(latitude);
    }

    async getLatitudeInput() {
        return this.latitudeInput.getAttribute('value');
    }

    async setLongitudeInput(longitude) {
        await this.longitudeInput.sendKeys(longitude);
    }

    async getLongitudeInput() {
        return this.longitudeInput.getAttribute('value');
    }

    async setPrecisionInput(precision) {
        await this.precisionInput.sendKeys(precision);
    }

    async getPrecisionInput() {
        return this.precisionInput.getAttribute('value');
    }

    async setAltitudeInput(altitude) {
        await this.altitudeInput.sendKeys(altitude);
    }

    async getAltitudeInput() {
        return this.altitudeInput.getAttribute('value');
    }

    async setContactNomInput(contactNom) {
        await this.contactNomInput.sendKeys(contactNom);
    }

    async getContactNomInput() {
        return this.contactNomInput.getAttribute('value');
    }

    async modePrestataireSelectLastOption() {
        await this.modePrestataireSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async modePrestataireSelectOption(option) {
        await this.modePrestataireSelect.sendKeys(option);
    }

    getModePrestataireSelect(): ElementFinder {
        return this.modePrestataireSelect;
    }

    async getModePrestataireSelectedOption() {
        return this.modePrestataireSelect.element(by.css('option:checked')).getText();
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

    async communeSelectLastOption() {
        await this.communeSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async communeSelectOption(option) {
        await this.communeSelect.sendKeys(option);
    }

    getCommuneSelect(): ElementFinder {
        return this.communeSelect;
    }

    async getCommuneSelectedOption() {
        return this.communeSelect.element(by.css('option:checked')).getText();
    }

    async typePrestataireSelectLastOption() {
        await this.typePrestataireSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async typePrestataireSelectOption(option) {
        await this.typePrestataireSelect.sendKeys(option);
    }

    getTypePrestataireSelect(): ElementFinder {
        return this.typePrestataireSelect;
    }

    async getTypePrestataireSelectedOption() {
        return this.typePrestataireSelect.element(by.css('option:checked')).getText();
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

export class PrestataireDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-prestataire-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-prestataire'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
