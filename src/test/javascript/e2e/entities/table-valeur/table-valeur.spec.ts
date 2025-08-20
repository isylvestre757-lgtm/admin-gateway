/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { TableValeurComponentsPage, TableValeurDeleteDialog, TableValeurUpdatePage } from './table-valeur.page-object';

const expect = chai.expect;

describe('TableValeur e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let tableValeurUpdatePage: TableValeurUpdatePage;
    let tableValeurComponentsPage: TableValeurComponentsPage;
    let tableValeurDeleteDialog: TableValeurDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load TableValeurs', async () => {
        await navBarPage.goToEntity('table-valeur');
        tableValeurComponentsPage = new TableValeurComponentsPage();
        await browser.wait(ec.visibilityOf(tableValeurComponentsPage.title), 5000);
        expect(await tableValeurComponentsPage.getTitle()).to.eq('Table Valeurs');
    });

    it('should load create TableValeur page', async () => {
        await tableValeurComponentsPage.clickOnCreateButton();
        tableValeurUpdatePage = new TableValeurUpdatePage();
        expect(await tableValeurUpdatePage.getPageTitle()).to.eq('Create or edit a Table Valeur');
        await tableValeurUpdatePage.cancel();
    });

    it('should create and save TableValeurs', async () => {
        const nbButtonsBeforeCreate = await tableValeurComponentsPage.countDeleteButtons();

        await tableValeurComponentsPage.clickOnCreateButton();
        await promise.all([
            tableValeurUpdatePage.setCodeInput('code'),
            tableValeurUpdatePage.setLibelleInput('libelle'),
            tableValeurUpdatePage.tableValeurSelectLastOption()
        ]);
        expect(await tableValeurUpdatePage.getCodeInput()).to.eq('code');
        expect(await tableValeurUpdatePage.getLibelleInput()).to.eq('libelle');
        await tableValeurUpdatePage.save();
        expect(await tableValeurUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await tableValeurComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last TableValeur', async () => {
        const nbButtonsBeforeDelete = await tableValeurComponentsPage.countDeleteButtons();
        await tableValeurComponentsPage.clickOnLastDeleteButton();

        tableValeurDeleteDialog = new TableValeurDeleteDialog();
        expect(await tableValeurDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Table Valeur?');
        await tableValeurDeleteDialog.clickOnConfirmButton();

        expect(await tableValeurComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
