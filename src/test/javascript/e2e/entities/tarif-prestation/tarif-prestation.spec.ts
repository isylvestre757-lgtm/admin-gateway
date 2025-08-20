/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { TarifPrestationComponentsPage, TarifPrestationDeleteDialog, TarifPrestationUpdatePage } from './tarif-prestation.page-object';

const expect = chai.expect;

describe('TarifPrestation e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let tarifPrestationUpdatePage: TarifPrestationUpdatePage;
    let tarifPrestationComponentsPage: TarifPrestationComponentsPage;
    let tarifPrestationDeleteDialog: TarifPrestationDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load TarifPrestations', async () => {
        await navBarPage.goToEntity('tarif-prestation');
        tarifPrestationComponentsPage = new TarifPrestationComponentsPage();
        await browser.wait(ec.visibilityOf(tarifPrestationComponentsPage.title), 5000);
        expect(await tarifPrestationComponentsPage.getTitle()).to.eq('Tarif Prestations');
    });

    it('should load create TarifPrestation page', async () => {
        await tarifPrestationComponentsPage.clickOnCreateButton();
        tarifPrestationUpdatePage = new TarifPrestationUpdatePage();
        expect(await tarifPrestationUpdatePage.getPageTitle()).to.eq('Create or edit a Tarif Prestation');
        await tarifPrestationUpdatePage.cancel();
    });

    it('should create and save TarifPrestations', async () => {
        const nbButtonsBeforeCreate = await tarifPrestationComponentsPage.countDeleteButtons();

        await tarifPrestationComponentsPage.clickOnCreateButton();
        await promise.all([tarifPrestationUpdatePage.tarifSelectLastOption(), tarifPrestationUpdatePage.prestationSelectLastOption()]);
        await tarifPrestationUpdatePage.save();
        expect(await tarifPrestationUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await tarifPrestationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last TarifPrestation', async () => {
        const nbButtonsBeforeDelete = await tarifPrestationComponentsPage.countDeleteButtons();
        await tarifPrestationComponentsPage.clickOnLastDeleteButton();

        tarifPrestationDeleteDialog = new TarifPrestationDeleteDialog();
        expect(await tarifPrestationDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Tarif Prestation?');
        await tarifPrestationDeleteDialog.clickOnConfirmButton();

        expect(await tarifPrestationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
