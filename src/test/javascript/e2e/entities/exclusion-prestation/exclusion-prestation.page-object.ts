import { element, by, ElementFinder } from 'protractor';

export class ExclusionPrestationComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-exclusion-prestation div table .btn-danger'));
    title = element.all(by.css('jhi-exclusion-prestation div h2#page-heading span')).first();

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

export class ExclusionPrestationUpdatePage {
    pageTitle = element(by.id('jhi-exclusion-prestation-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    prestationSelect = element(by.id('field_prestation'));
    typeAssureurSelect = element(by.id('field_typeAssureur'));

    async getPageTitle() {
        return this.pageTitle.getText();
    }

    async prestationSelectLastOption() {
        await this.prestationSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async prestationSelectOption(option) {
        await this.prestationSelect.sendKeys(option);
    }

    getPrestationSelect(): ElementFinder {
        return this.prestationSelect;
    }

    async getPrestationSelectedOption() {
        return this.prestationSelect.element(by.css('option:checked')).getText();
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

export class ExclusionPrestationDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-exclusionPrestation-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-exclusionPrestation'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
