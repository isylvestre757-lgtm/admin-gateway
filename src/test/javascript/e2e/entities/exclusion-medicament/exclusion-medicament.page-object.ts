import { element, by, ElementFinder } from 'protractor';

export class ExclusionMedicamentComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-exclusion-medicament div table .btn-danger'));
    title = element.all(by.css('jhi-exclusion-medicament div h2#page-heading span')).first();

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

export class ExclusionMedicamentUpdatePage {
    pageTitle = element(by.id('jhi-exclusion-medicament-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    medicamentSelect = element(by.id('field_medicament'));
    typeAssureurSelect = element(by.id('field_typeAssureur'));

    async getPageTitle() {
        return this.pageTitle.getText();
    }

    async medicamentSelectLastOption() {
        await this.medicamentSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async medicamentSelectOption(option) {
        await this.medicamentSelect.sendKeys(option);
    }

    getMedicamentSelect(): ElementFinder {
        return this.medicamentSelect;
    }

    async getMedicamentSelectedOption() {
        return this.medicamentSelect.element(by.css('option:checked')).getText();
    }

    async typeAssureurSelectLastOption() {
        await this.typeAssureurSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async typeAssureurSelectOption(option) {
        await this.typeAssureurSelect.sendKeys(option);
    }

    getTypeAssureurSelect(): ElementFinder {
        return this.typeAssureurSelect;
    }

    async getTypeAssureurSelectedOption() {
        return this.typeAssureurSelect.element(by.css('option:checked')).getText();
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

export class ExclusionMedicamentDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-exclusionMedicament-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-exclusionMedicament'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
