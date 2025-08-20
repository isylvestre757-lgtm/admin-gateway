import { element, by, ElementFinder } from 'protractor';

export class TraceUtilisateurComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-trace-utilisateur div table .btn-danger'));
    title = element.all(by.css('jhi-trace-utilisateur div h2#page-heading span')).first();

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

export class TraceUtilisateurUpdatePage {
    pageTitle = element(by.id('jhi-trace-utilisateur-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    userIdInput = element(by.id('field_userId'));
    personneIdInput = element(by.id('field_personneId'));
    structureIdInput = element(by.id('field_structureId'));
    roleIdInput = element(by.id('field_roleId'));
    actionInput = element(by.id('field_action'));
    tableNameInput = element(by.id('field_tableName'));
    userInsertInput = element(by.id('field_userInsert'));
    dateInsertInput = element(by.id('field_dateInsert'));
    dateLastUpdateInput = element(by.id('field_dateLastUpdate'));

    async getPageTitle() {
        return this.pageTitle.getText();
    }

    async setUserIdInput(userId) {
        await this.userIdInput.sendKeys(userId);
    }

    async getUserIdInput() {
        return this.userIdInput.getAttribute('value');
    }

    async setPersonneIdInput(personneId) {
        await this.personneIdInput.sendKeys(personneId);
    }

    async getPersonneIdInput() {
        return this.personneIdInput.getAttribute('value');
    }

    async setStructureIdInput(structureId) {
        await this.structureIdInput.sendKeys(structureId);
    }

    async getStructureIdInput() {
        return this.structureIdInput.getAttribute('value');
    }

    async setRoleIdInput(roleId) {
        await this.roleIdInput.sendKeys(roleId);
    }

    async getRoleIdInput() {
        return this.roleIdInput.getAttribute('value');
    }

    async setActionInput(action) {
        await this.actionInput.sendKeys(action);
    }

    async getActionInput() {
        return this.actionInput.getAttribute('value');
    }

    async setTableNameInput(tableName) {
        await this.tableNameInput.sendKeys(tableName);
    }

    async getTableNameInput() {
        return this.tableNameInput.getAttribute('value');
    }

    async setUserInsertInput(userInsert) {
        await this.userInsertInput.sendKeys(userInsert);
    }

    async getUserInsertInput() {
        return this.userInsertInput.getAttribute('value');
    }

    async setDateInsertInput(dateInsert) {
        await this.dateInsertInput.sendKeys(dateInsert);
    }

    async getDateInsertInput() {
        return this.dateInsertInput.getAttribute('value');
    }

    async setDateLastUpdateInput(dateLastUpdate) {
        await this.dateLastUpdateInput.sendKeys(dateLastUpdate);
    }

    async getDateLastUpdateInput() {
        return this.dateLastUpdateInput.getAttribute('value');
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

export class TraceUtilisateurDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-traceUtilisateur-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-traceUtilisateur'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
