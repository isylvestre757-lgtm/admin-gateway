/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { PointFacturationComponentsPage, PointFacturationDeleteDialog, PointFacturationUpdatePage } from './point-facturation.page-object';

const expect = chai.expect;

describe('PointFacturation e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let pointFacturationUpdatePage: PointFacturationUpdatePage;
    let pointFacturationComponentsPage: PointFacturationComponentsPage;
    /*let pointFacturationDeleteDialog: PointFacturationDeleteDialog;*/

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load PointFacturations', async () => {
        await navBarPage.goToEntity('point-facturation');
        pointFacturationComponentsPage = new PointFacturationComponentsPage();
        await browser.wait(ec.visibilityOf(pointFacturationComponentsPage.title), 5000);
        expect(await pointFacturationComponentsPage.getTitle()).to.eq('Point Facturations');
    });

    it('should load create PointFacturation page', async () => {
        await pointFacturationComponentsPage.clickOnCreateButton();
        pointFacturationUpdatePage = new PointFacturationUpdatePage();
        expect(await pointFacturationUpdatePage.getPageTitle()).to.eq('Create or edit a Point Facturation');
        await pointFacturationUpdatePage.cancel();
    });

    /* it('should create and save PointFacturations', async () => {
        const nbButtonsBeforeCreate = await pointFacturationComponentsPage.countDeleteButtons();

        await pointFacturationComponentsPage.clickOnCreateButton();
        await promise.all([
            pointFacturationUpdatePage.setCodeInput('code'),
            pointFacturationUpdatePage.setLibelleInput('libelle'),
            pointFacturationUpdatePage.prestataireSelectLastOption(),
        ]);
        expect(await pointFacturationUpdatePage.getCodeInput()).to.eq('code');
        expect(await pointFacturationUpdatePage.getLibelleInput()).to.eq('libelle');
        await pointFacturationUpdatePage.save();
        expect(await pointFacturationUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await pointFacturationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });*/

    /* it('should delete last PointFacturation', async () => {
        const nbButtonsBeforeDelete = await pointFacturationComponentsPage.countDeleteButtons();
        await pointFacturationComponentsPage.clickOnLastDeleteButton();

        pointFacturationDeleteDialog = new PointFacturationDeleteDialog();
        expect(await pointFacturationDeleteDialog.getDialogTitle())
            .to.eq('Are you sure you want to delete this Point Facturation?');
        await pointFacturationDeleteDialog.clickOnConfirmButton();

        expect(await pointFacturationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });*/

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
