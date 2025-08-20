import { element, by, ElementFinder } from 'protractor';

export class UtilisateurComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-utilisateur div table .btn-danger'));
    title = element.all(by.css('jhi-utilisateur div h2#page-heading span')).first();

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

export class UtilisateurUpdatePage {
    pageTitle = element(by.id('jhi-utilisateur-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    loginInput = element(by.id('field_login'));
    passwordInput = element(by.id('field_password'));
    statutInput = element(by.id('field_statut'));
    dateCreationInput = element(by.id('field_dateCreation'));
    structureSelect = element(by.id('field_structure'));
    personneSelect = element(by.id('field_personne'));
    roleSelect = element(by.id('field_role'));

    async getPageTitle() {
        return this.pageTitle.getText();
    }

    async setLoginInput(login) {
        await this.loginInput.sendKeys(login);
    }

    async getLoginInput() {
        return this.loginInput.getAttribute('value');
    }

    async setPasswordInput(password) {
        await this.passwordInput.sendKeys(password);
    }

    async getPasswordInput() {
        return this.passwordInput.getAttribute('value');
    }

    getStatutInput() {
        return this.statutInput;
    }
    async setDateCreationInput(dateCreation) {
        await this.dateCreationInput.sendKeys(dateCreation);
    }

    async getDateCreationInput() {
        return this.dateCreationInput.getAttribute('value');
    }

    async structureSelectLastOption() {
        await this.structureSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async structureSelectOption(option) {
        await this.structureSelect.sendKeys(option);
    }

    getStructureSelect(): ElementFinder {
        return this.structureSelect;
    }

    async getStructureSelectedOption() {
        return this.structureSelect.element(by.css('option:checked')).getText();
    }

    async personneSelectLastOption() {
        await this.personneSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async personneSelectOption(option) {
        await this.personneSelect.sendKeys(option);
    }

    getPersonneSelect(): ElementFinder {
        return this.personneSelect;
    }

    async getPersonneSelectedOption() {
        return this.personneSelect.element(by.css('option:checked')).getText();
    }

    async roleSelectLastOption() {
        await this.roleSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async roleSelectOption(option) {
        await this.roleSelect.sendKeys(option);
    }

    getRoleSelect(): ElementFinder {
        return this.roleSelect;
    }

    async getRoleSelectedOption() {
        return this.roleSelect.element(by.css('option:checked')).getText();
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

export class UtilisateurDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-utilisateur-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-utilisateur'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
