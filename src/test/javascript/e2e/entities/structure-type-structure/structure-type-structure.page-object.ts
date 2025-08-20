import { element, by, ElementFinder } from 'protractor';

export class StructureTypeStructureComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-structure-type-structure div table .btn-danger'));
    title = element.all(by.css('jhi-structure-type-structure div h2#page-heading span')).first();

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

export class StructureTypeStructureUpdatePage {
    pageTitle = element(by.id('jhi-structure-type-structure-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    codeStructureInput = element(by.id('field_codeStructure'));
    codeTypeStructureInput = element(by.id('field_codeTypeStructure'));

    async getPageTitle() {
        return this.pageTitle.getText();
    }

    async setCodeStructureInput(codeStructure) {
        await this.codeStructureInput.sendKeys(codeStructure);
    }

    async getCodeStructureInput() {
        return this.codeStructureInput.getAttribute('value');
    }

    async setCodeTypeStructureInput(codeTypeStructure) {
        await this.codeTypeStructureInput.sendKeys(codeTypeStructure);
    }

    async getCodeTypeStructureInput() {
        return this.codeTypeStructureInput.getAttribute('value');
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

export class StructureTypeStructureDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-structureTypeStructure-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-structureTypeStructure'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
