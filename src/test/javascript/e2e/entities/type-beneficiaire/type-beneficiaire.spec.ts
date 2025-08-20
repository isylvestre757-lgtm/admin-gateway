/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { TypeBeneficiaireComponentsPage, TypeBeneficiaireDeleteDialog, TypeBeneficiaireUpdatePage } from './type-beneficiaire.page-object';

const expect = chai.expect;

describe('TypeBeneficiaire e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let typeBeneficiaireUpdatePage: TypeBeneficiaireUpdatePage;
    let typeBeneficiaireComponentsPage: TypeBeneficiaireComponentsPage;
    let typeBeneficiaireDeleteDialog: TypeBeneficiaireDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load TypeBeneficiaires', async () => {
        await navBarPage.goToEntity('type-beneficiaire');
        typeBeneficiaireComponentsPage = new TypeBeneficiaireComponentsPage();
        expect(await typeBeneficiaireComponentsPage.getTitle()).to.eq('Type Beneficiaires');
    });

    it('should load create TypeBeneficiaire page', async () => {
        await typeBeneficiaireComponentsPage.clickOnCreateButton();
        typeBeneficiaireUpdatePage = new TypeBeneficiaireUpdatePage();
        expect(await typeBeneficiaireUpdatePage.getPageTitle()).to.eq('Create or edit a Type Beneficiaire');
        await typeBeneficiaireUpdatePage.cancel();
    });

    it('should create and save TypeBeneficiaires', async () => {
        const nbButtonsBeforeCreate = await typeBeneficiaireComponentsPage.countDeleteButtons();

        await typeBeneficiaireComponentsPage.clickOnCreateButton();
        await promise.all([typeBeneficiaireUpdatePage.setCodeInput('code'), typeBeneficiaireUpdatePage.setLibelleInput('libelle')]);
        expect(await typeBeneficiaireUpdatePage.getCodeInput()).to.eq('code');
        expect(await typeBeneficiaireUpdatePage.getLibelleInput()).to.eq('libelle');
        await typeBeneficiaireUpdatePage.save();
        expect(await typeBeneficiaireUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await typeBeneficiaireComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last TypeBeneficiaire', async () => {
        const nbButtonsBeforeDelete = await typeBeneficiaireComponentsPage.countDeleteButtons();
        await typeBeneficiaireComponentsPage.clickOnLastDeleteButton();

        typeBeneficiaireDeleteDialog = new TypeBeneficiaireDeleteDialog();
        expect(await typeBeneficiaireDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Type Beneficiaire?');
        await typeBeneficiaireDeleteDialog.clickOnConfirmButton();

        expect(await typeBeneficiaireComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
