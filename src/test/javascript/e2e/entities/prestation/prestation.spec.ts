/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { PrestationComponentsPage, PrestationDeleteDialog, PrestationUpdatePage } from './prestation.page-object';

const expect = chai.expect;

describe('Prestation e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let prestationUpdatePage: PrestationUpdatePage;
    let prestationComponentsPage: PrestationComponentsPage;
    /*let prestationDeleteDialog: PrestationDeleteDialog;*/

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Prestations', async () => {
        await navBarPage.goToEntity('prestation');
        prestationComponentsPage = new PrestationComponentsPage();
        await browser.wait(ec.visibilityOf(prestationComponentsPage.title), 5000);
        expect(await prestationComponentsPage.getTitle()).to.eq('Prestations');
    });

    it('should load create Prestation page', async () => {
        await prestationComponentsPage.clickOnCreateButton();
        prestationUpdatePage = new PrestationUpdatePage();
        expect(await prestationUpdatePage.getPageTitle()).to.eq('Create or edit a Prestation');
        await prestationUpdatePage.cancel();
    });

    /* it('should create and save Prestations', async () => {
        const nbButtonsBeforeCreate = await prestationComponentsPage.countDeleteButtons();

        await prestationComponentsPage.clickOnCreateButton();
        await promise.all([
            prestationUpdatePage.setCodeInput('code'),
            prestationUpdatePage.setLibelleInput('libelle'),
            prestationUpdatePage.typePrestationSelectLastOption(),
        ]);
        expect(await prestationUpdatePage.getCodeInput()).to.eq('code');
        expect(await prestationUpdatePage.getLibelleInput()).to.eq('libelle');
        await prestationUpdatePage.save();
        expect(await prestationUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await prestationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });*/

    /* it('should delete last Prestation', async () => {
        const nbButtonsBeforeDelete = await prestationComponentsPage.countDeleteButtons();
        await prestationComponentsPage.clickOnLastDeleteButton();

        prestationDeleteDialog = new PrestationDeleteDialog();
        expect(await prestationDeleteDialog.getDialogTitle())
            .to.eq('Are you sure you want to delete this Prestation?');
        await prestationDeleteDialog.clickOnConfirmButton();

        expect(await prestationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });*/

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
