import { element, by, ElementFinder } from 'protractor';

export class PermissionComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-permission div table .btn-danger'));
    title = element.all(by.css('jhi-permission div h2#page-heading span')).first();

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

export class PermissionUpdatePage {
    pageTitle = element(by.id('jhi-permission-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    statutInput = element(by.id('field_statut'));
    roleSelect = element(by.id('field_role'));
    actionSelect = element(by.id('field_action'));

    async getPageTitle() {
        return this.pageTitle.getText();
    }

    getStatutInput() {
        return this.statutInput;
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

    async actionSelectLastOption() {
        await this.actionSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async actionSelectOption(option) {
        await this.actionSelect.sendKeys(option);
    }

    getActionSelect(): ElementFinder {
        return this.actionSelect;
    }

    async getActionSelectedOption() {
        return this.actionSelect.element(by.css('option:checked')).getText();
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

export class PermissionDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-permission-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-permission'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
