import { element, by, ElementFinder } from 'protractor';

export class ParametrageStructureComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-parametrage-structure div table .btn-danger'));
    title = element.all(by.css('jhi-parametrage-structure div h2#page-heading span')).first();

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

export class ParametrageStructureUpdatePage {
    pageTitle = element(by.id('jhi-parametrage-structure-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    valeurInput = element(by.id('field_valeur'));
    tableValeurSelect = element(by.id('field_tableValeur'));
    structureSelect = element(by.id('field_structure'));

    async getPageTitle() {
        return this.pageTitle.getText();
    }

    async setValeurInput(valeur) {
        await this.valeurInput.sendKeys(valeur);
    }

    async getValeurInput() {
        return this.valeurInput.getAttribute('value');
    }

    async tableValeurSelectLastOption() {
        await this.tableValeurSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async tableValeurSelectOption(option) {
        await this.tableValeurSelect.sendKeys(option);
    }

    getTableValeurSelect(): ElementFinder {
        return this.tableValeurSelect;
    }

    async getTableValeurSelectedOption() {
        return this.tableValeurSelect.element(by.css('option:checked')).getText();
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

export class ParametrageStructureDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-parametrageStructure-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-parametrageStructure'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
