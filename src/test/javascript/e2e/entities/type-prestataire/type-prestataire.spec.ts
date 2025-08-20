/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { TypePrestataireComponentsPage, TypePrestataireDeleteDialog, TypePrestataireUpdatePage } from './type-prestataire.page-object';

const expect = chai.expect;

describe('TypePrestataire e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let typePrestataireUpdatePage: TypePrestataireUpdatePage;
    let typePrestataireComponentsPage: TypePrestataireComponentsPage;
    /*let typePrestataireDeleteDialog: TypePrestataireDeleteDialog;*/

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load TypePrestataires', async () => {
        await navBarPage.goToEntity('type-prestataire');
        typePrestataireComponentsPage = new TypePrestataireComponentsPage();
        await browser.wait(ec.visibilityOf(typePrestataireComponentsPage.title), 5000);
        expect(await typePrestataireComponentsPage.getTitle()).to.eq('Type Prestataires');
    });

    it('should load create TypePrestataire page', async () => {
        await typePrestataireComponentsPage.clickOnCreateButton();
        typePrestataireUpdatePage = new TypePrestataireUpdatePage();
        expect(await typePrestataireUpdatePage.getPageTitle()).to.eq('Create or edit a Type Prestataire');
        await typePrestataireUpdatePage.cancel();
    });

    /* it('should create and save TypePrestataires', async () => {
        const nbButtonsBeforeCreate = await typePrestataireComponentsPage.countDeleteButtons();

        await typePrestataireComponentsPage.clickOnCreateButton();
        await promise.all([
            typePrestataireUpdatePage.setCodeInput('code'),
            typePrestataireUpdatePage.setLibelleInput('libelle'),
            typePrestataireUpdatePage.tableValeurSelectLastOption(),
        ]);
        expect(await typePrestataireUpdatePage.getCodeInput()).to.eq('code');
        expect(await typePrestataireUpdatePage.getLibelleInput()).to.eq('libelle');
        await typePrestataireUpdatePage.save();
        expect(await typePrestataireUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await typePrestataireComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });*/

    /* it('should delete last TypePrestataire', async () => {
        const nbButtonsBeforeDelete = await typePrestataireComponentsPage.countDeleteButtons();
        await typePrestataireComponentsPage.clickOnLastDeleteButton();

        typePrestataireDeleteDialog = new TypePrestataireDeleteDialog();
        expect(await typePrestataireDeleteDialog.getDialogTitle())
            .to.eq('Are you sure you want to delete this Type Prestataire?');
        await typePrestataireDeleteDialog.clickOnConfirmButton();

        expect(await typePrestataireComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });*/

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
