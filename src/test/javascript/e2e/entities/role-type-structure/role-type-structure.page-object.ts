import { element, by, ElementFinder } from 'protractor';

export class RoleTypeStructureComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-role-type-structure div table .btn-danger'));
    title = element.all(by.css('jhi-role-type-structure div h2#page-heading span')).first();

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

export class RoleTypeStructureUpdatePage {
    pageTitle = element(by.id('jhi-role-type-structure-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    roleSelect = element(by.id('field_role'));
    typeStructureSelect = element(by.id('field_typeStructure'));

    async getPageTitle() {
        return this.pageTitle.getText();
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

    async typeStructureSelectLastOption() {
        await this.typeStructureSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async typeStructureSelectOption(option) {
        await this.typeStructureSelect.sendKeys(option);
    }

    getTypeStructureSelect(): ElementFinder {
        return this.typeStructureSelect;
    }

    async getTypeStructureSelectedOption() {
        return this.typeStructureSelect.element(by.css('option:checked')).getText();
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

export class RoleTypeStructureDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-roleTypeStructure-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-roleTypeStructure'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
