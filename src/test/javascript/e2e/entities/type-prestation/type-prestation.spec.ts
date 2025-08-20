/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { TypePrestationComponentsPage, TypePrestationDeleteDialog, TypePrestationUpdatePage } from './type-prestation.page-object';

const expect = chai.expect;

describe('TypePrestation e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let typePrestationUpdatePage: TypePrestationUpdatePage;
    let typePrestationComponentsPage: TypePrestationComponentsPage;
    let typePrestationDeleteDialog: TypePrestationDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load TypePrestations', async () => {
        await navBarPage.goToEntity('type-prestation');
        typePrestationComponentsPage = new TypePrestationComponentsPage();
        await browser.wait(ec.visibilityOf(typePrestationComponentsPage.title), 5000);
        expect(await typePrestationComponentsPage.getTitle()).to.eq('Type Prestations');
    });

    it('should load create TypePrestation page', async () => {
        await typePrestationComponentsPage.clickOnCreateButton();
        typePrestationUpdatePage = new TypePrestationUpdatePage();
        expect(await typePrestationUpdatePage.getPageTitle()).to.eq('Create or edit a Type Prestation');
        await typePrestationUpdatePage.cancel();
    });

    it('should create and save TypePrestations', async () => {
        const nbButtonsBeforeCreate = await typePrestationComponentsPage.countDeleteButtons();

        await typePrestationComponentsPage.clickOnCreateButton();
        await promise.all([
            typePrestationUpdatePage.setCodeInput('code'),
            typePrestationUpdatePage.setLibelleInput('libelle'),
            typePrestationUpdatePage.categorieSelectLastOption()
        ]);
        expect(await typePrestationUpdatePage.getCodeInput()).to.eq('code');
        expect(await typePrestationUpdatePage.getLibelleInput()).to.eq('libelle');
        await typePrestationUpdatePage.save();
        expect(await typePrestationUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await typePrestationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last TypePrestation', async () => {
        const nbButtonsBeforeDelete = await typePrestationComponentsPage.countDeleteButtons();
        await typePrestationComponentsPage.clickOnLastDeleteButton();

        typePrestationDeleteDialog = new TypePrestationDeleteDialog();
        expect(await typePrestationDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Type Prestation?');
        await typePrestationDeleteDialog.clickOnConfirmButton();

        expect(await typePrestationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
