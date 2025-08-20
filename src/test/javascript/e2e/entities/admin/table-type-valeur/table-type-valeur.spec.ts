/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../../page-objects/jhi-page-objects';

import { TableTypeValeurComponentsPage, TableTypeValeurDeleteDialog, TableTypeValeurUpdatePage } from './table-type-valeur.page-object';

const expect = chai.expect;

describe('TableTypeValeur e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let tableTypeValeurUpdatePage: TableTypeValeurUpdatePage;
    let tableTypeValeurComponentsPage: TableTypeValeurComponentsPage;
    let tableTypeValeurDeleteDialog: TableTypeValeurDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load TableTypeValeurs', async () => {
        await navBarPage.goToEntity('table-type-valeur');
        tableTypeValeurComponentsPage = new TableTypeValeurComponentsPage();
        await browser.wait(ec.visibilityOf(tableTypeValeurComponentsPage.title), 5000);
        expect(await tableTypeValeurComponentsPage.getTitle()).to.eq('Table Type Valeurs');
    });

    it('should load create TableTypeValeur page', async () => {
        await tableTypeValeurComponentsPage.clickOnCreateButton();
        tableTypeValeurUpdatePage = new TableTypeValeurUpdatePage();
        expect(await tableTypeValeurUpdatePage.getPageTitle()).to.eq('Create or edit a Table Type Valeur');
        await tableTypeValeurUpdatePage.cancel();
    });

    it('should create and save TableTypeValeurs', async () => {
        const nbButtonsBeforeCreate = await tableTypeValeurComponentsPage.countDeleteButtons();

        await tableTypeValeurComponentsPage.clickOnCreateButton();
        await promise.all([tableTypeValeurUpdatePage.setCodeInput('code'), tableTypeValeurUpdatePage.setLibelleInput('libelle')]);
        expect(await tableTypeValeurUpdatePage.getCodeInput()).to.eq('code');
        expect(await tableTypeValeurUpdatePage.getLibelleInput()).to.eq('libelle');
        await tableTypeValeurUpdatePage.save();
        expect(await tableTypeValeurUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await tableTypeValeurComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last TableTypeValeur', async () => {
        const nbButtonsBeforeDelete = await tableTypeValeurComponentsPage.countDeleteButtons();
        await tableTypeValeurComponentsPage.clickOnLastDeleteButton();

        tableTypeValeurDeleteDialog = new TableTypeValeurDeleteDialog();
        expect(await tableTypeValeurDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Table Type Valeur?');
        await tableTypeValeurDeleteDialog.clickOnConfirmButton();

        expect(await tableTypeValeurComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
