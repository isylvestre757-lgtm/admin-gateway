import { element, by, ElementFinder } from 'protractor';

export class ExclusionServiceComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-exclusion-service div table .btn-danger'));
    title = element.all(by.css('jhi-exclusion-service div h2#page-heading span')).first();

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

export class ExclusionServiceUpdatePage {
    pageTitle = element(by.id('jhi-exclusion-service-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    serviceOffertSelect = element(by.id('field_serviceOffert'));
    typeAssureurSelect = element(by.id('field_typeAssureur'));
    gestionnaireSelect = element(by.id('field_gestionnaire'));

    async getPageTitle() {
        return this.pageTitle.getText();
    }

    async serviceOffertSelectLastOption() {
        await this.serviceOffertSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async serviceOffertSelectOption(option) {
        await this.serviceOffertSelect.sendKeys(option);
    }

    getServiceOffertSelect(): ElementFinder {
        return this.serviceOffertSelect;
    }

    async getServiceOffertSelectedOption() {
        return this.serviceOffertSelect.element(by.css('option:checked')).getText();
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

    async gestionnaireSelectLastOption() {
        await this.gestionnaireSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async gestionnaireSelectOption(option) {
        await this.gestionnaireSelect.sendKeys(option);
    }

    getGestionnaireSelect(): ElementFinder {
        return this.gestionnaireSelect;
    }

    async getGestionnaireSelectedOption() {
        return this.gestionnaireSelect.element(by.css('option:checked')).getText();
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

export class ExclusionServiceDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-exclusionService-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-exclusionService'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
