import { element, by, ElementFinder } from 'protractor';

export class PersonneComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-personne div table .btn-danger'));
    title = element.all(by.css('jhi-personne div h2#page-heading span')).first();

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

export class PersonneUpdatePage {
    pageTitle = element(by.id('jhi-personne-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    nomInput = element(by.id('field_nom'));
    prenomInput = element(by.id('field_prenom'));
    sexeSelect = element(by.id('field_sexe'));
    telephoneInput = element(by.id('field_telephone'));
    emailInput = element(by.id('field_email'));
    cinInput = element(by.id('field_cin'));
    matriculeInput = element(by.id('field_matricule'));
    lieuNaissanceInput = element(by.id('field_lieuNaissance'));
    dateNaissanceInput = element(by.id('field_dateNaissance'));
    fonctionInput = element(by.id('field_fonction'));

    async getPageTitle() {
        return this.pageTitle.getText();
    }

    async setNomInput(nom) {
        await this.nomInput.sendKeys(nom);
    }

    async getNomInput() {
        return this.nomInput.getAttribute('value');
    }

    async setPrenomInput(prenom) {
        await this.prenomInput.sendKeys(prenom);
    }

    async getPrenomInput() {
        return this.prenomInput.getAttribute('value');
    }

    async setSexeSelect(sexe) {
        await this.sexeSelect.sendKeys(sexe);
    }

    async getSexeSelect() {
        return this.sexeSelect.element(by.css('option:checked')).getText();
    }

    async sexeSelectLastOption() {
        await this.sexeSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async setTelephoneInput(telephone) {
        await this.telephoneInput.sendKeys(telephone);
    }

    async getTelephoneInput() {
        return this.telephoneInput.getAttribute('value');
    }

    async setEmailInput(email) {
        await this.emailInput.sendKeys(email);
    }

    async getEmailInput() {
        return this.emailInput.getAttribute('value');
    }

    async setCinInput(cin) {
        await this.cinInput.sendKeys(cin);
    }

    async getCinInput() {
        return this.cinInput.getAttribute('value');
    }

    async setMatriculeInput(matricule) {
        await this.matriculeInput.sendKeys(matricule);
    }

    async getMatriculeInput() {
        return this.matriculeInput.getAttribute('value');
    }

    async setLieuNaissanceInput(lieuNaissance) {
        await this.lieuNaissanceInput.sendKeys(lieuNaissance);
    }

    async getLieuNaissanceInput() {
        return this.lieuNaissanceInput.getAttribute('value');
    }

    async setDateNaissanceInput(dateNaissance) {
        await this.dateNaissanceInput.sendKeys(dateNaissance);
    }

    async getDateNaissanceInput() {
        return this.dateNaissanceInput.getAttribute('value');
    }

    async setFonctionInput(fonction) {
        await this.fonctionInput.sendKeys(fonction);
    }

    async getFonctionInput() {
        return this.fonctionInput.getAttribute('value');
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

export class PersonneDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-personne-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-personne'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
