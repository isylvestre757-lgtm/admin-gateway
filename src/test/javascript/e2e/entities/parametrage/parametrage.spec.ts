/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { ParametrageComponentsPage, ParametrageDeleteDialog, ParametrageUpdatePage } from './parametrage.page-object';

const expect = chai.expect;

describe('Parametrage e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let parametrageUpdatePage: ParametrageUpdatePage;
    let parametrageComponentsPage: ParametrageComponentsPage;
    let parametrageDeleteDialog: ParametrageDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Parametrages', async () => {
        await navBarPage.goToEntity('parametrage');
        parametrageComponentsPage = new ParametrageComponentsPage();
        await browser.wait(ec.visibilityOf(parametrageComponentsPage.title), 5000);
        expect(await parametrageComponentsPage.getTitle()).to.eq('Parametrages');
    });

    it('should load create Parametrage page', async () => {
        await parametrageComponentsPage.clickOnCreateButton();
        parametrageUpdatePage = new ParametrageUpdatePage();
        expect(await parametrageUpdatePage.getPageTitle()).to.eq('Create or edit a Parametrage');
        await parametrageUpdatePage.cancel();
    });

    it('should create and save Parametrages', async () => {
        const nbButtonsBeforeCreate = await parametrageComponentsPage.countDeleteButtons();

        await parametrageComponentsPage.clickOnCreateButton();
        await promise.all([parametrageUpdatePage.setKeyInput('key'), parametrageUpdatePage.setValueInput('value')]);
        expect(await parametrageUpdatePage.getKeyInput()).to.eq('key');
        expect(await parametrageUpdatePage.getValueInput()).to.eq('value');
        await parametrageUpdatePage.save();
        expect(await parametrageUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await parametrageComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last Parametrage', async () => {
        const nbButtonsBeforeDelete = await parametrageComponentsPage.countDeleteButtons();
        await parametrageComponentsPage.clickOnLastDeleteButton();

        parametrageDeleteDialog = new ParametrageDeleteDialog();
        expect(await parametrageDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Parametrage?');
        await parametrageDeleteDialog.clickOnConfirmButton();

        expect(await parametrageComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
