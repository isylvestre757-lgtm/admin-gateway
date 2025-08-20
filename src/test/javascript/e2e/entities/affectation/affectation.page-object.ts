import { element, by, ElementFinder } from 'protractor';

export class AffectationComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-affectation div table .btn-danger'));
    title = element.all(by.css('jhi-affectation div h2#page-heading span')).first();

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

export class AffectationUpdatePage {
    pageTitle = element(by.id('jhi-affectation-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    codeStructureInput = element(by.id('field_codeStructure'));
    codeRoleInput = element(by.id('field_codeRole'));
    userIdInput = element(by.id('field_userId'));

    async getPageTitle() {
        return this.pageTitle.getText();
    }

    async setCodeStructureInput(codeStructure) {
        await this.codeStructureInput.sendKeys(codeStructure);
    }

    async getCodeStructureInput() {
        return this.codeStructureInput.getAttribute('value');
    }

    async setCodeRoleInput(codeRole) {
        await this.codeRoleInput.sendKeys(codeRole);
    }

    async getCodeRoleInput() {
        return this.codeRoleInput.getAttribute('value');
    }

    async setUserIdInput(userId) {
        await this.userIdInput.sendKeys(userId);
    }

    async getUserIdInput() {
        return this.userIdInput.getAttribute('value');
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

export class AffectationDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-affectation-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-affectation'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
