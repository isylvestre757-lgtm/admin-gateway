import { element, by, ElementFinder } from 'protractor';

export class TarifComponentsPage {
    createButton = element(by.id('jh-create-entity'));
    deleteButtons = element.all(by.css('jhi-tarif div table .btn-danger'));
    title = element.all(by.css('jhi-tarif div h2#page-heading span')).first();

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

export class TarifUpdatePage {
    pageTitle = element(by.id('jhi-tarif-heading'));
    saveButton = element(by.id('save-entity'));
    cancelButton = element(by.id('cancel-save'));
    tarifMinInput = element(by.id('field_tarifMin'));
    tarifMaxInput = element(by.id('field_tarifMax'));
    estFixeInput = element(by.id('field_estFixe'));
    estUnitaireInput = element(by.id('field_estUnitaire'));
    prestataireSelect = element(by.id('field_prestataire'));
    typePrestataireSelect = element(by.id('field_typePrestataire'));
    tarifSelect = element(by.id('field_tarif'));

    async getPageTitle() {
        return this.pageTitle.getText();
    }

    async setTarifMinInput(tarifMin) {
        await this.tarifMinInput.sendKeys(tarifMin);
    }

    async getTarifMinInput() {
        return this.tarifMinInput.getAttribute('value');
    }

    async setTarifMaxInput(tarifMax) {
        await this.tarifMaxInput.sendKeys(tarifMax);
    }

    async getTarifMaxInput() {
        return this.tarifMaxInput.getAttribute('value');
    }

    getEstFixeInput() {
        return this.estFixeInput;
    }
    getEstUnitaireInput() {
        return this.estUnitaireInput;
    }

    async prestataireSelectLastOption() {
        await this.prestataireSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async prestataireSelectOption(option) {
        await this.prestataireSelect.sendKeys(option);
    }

    getPrestataireSelect(): ElementFinder {
        return this.prestataireSelect;
    }

    async getPrestataireSelectedOption() {
        return this.prestataireSelect.element(by.css('option:checked')).getText();
    }

    async typePrestataireSelectLastOption() {
        await this.typePrestataireSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async typePrestataireSelectOption(option) {
        await this.typePrestataireSelect.sendKeys(option);
    }

    getTypePrestataireSelect(): ElementFinder {
        return this.typePrestataireSelect;
    }

    async getTypePrestataireSelectedOption() {
        return this.typePrestataireSelect.element(by.css('option:checked')).getText();
    }

    async tarifSelectLastOption() {
        await this.tarifSelect
            .all(by.tagName('option'))
            .last()
            .click();
    }

    async tarifSelectOption(option) {
        await this.tarifSelect.sendKeys(option);
    }

    getTarifSelect(): ElementFinder {
        return this.tarifSelect;
    }

    async getTarifSelectedOption() {
        return this.tarifSelect.element(by.css('option:checked')).getText();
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

export class TarifDeleteDialog {
    private dialogTitle = element(by.id('jhi-delete-tarif-heading'));
    private confirmButton = element(by.id('jhi-confirm-delete-tarif'));

    async getDialogTitle() {
        return this.dialogTitle.getText();
    }

    async clickOnConfirmButton() {
        await this.confirmButton.click();
    }
}
