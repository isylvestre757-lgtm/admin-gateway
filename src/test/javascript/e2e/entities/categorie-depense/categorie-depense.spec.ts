/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { CategorieDepenseComponentsPage, CategorieDepenseDeleteDialog, CategorieDepenseUpdatePage } from './categorie-depense.page-object';

const expect = chai.expect;

describe('CategorieDepense e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let categorieDepenseUpdatePage: CategorieDepenseUpdatePage;
    let categorieDepenseComponentsPage: CategorieDepenseComponentsPage;
    let categorieDepenseDeleteDialog: CategorieDepenseDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load CategorieDepenses', async () => {
        await navBarPage.goToEntity('categorie-depense');
        categorieDepenseComponentsPage = new CategorieDepenseComponentsPage();
        await browser.wait(ec.visibilityOf(categorieDepenseComponentsPage.title), 5000);
        expect(await categorieDepenseComponentsPage.getTitle()).to.eq('Categorie Depenses');
    });

    it('should load create CategorieDepense page', async () => {
        await categorieDepenseComponentsPage.clickOnCreateButton();
        categorieDepenseUpdatePage = new CategorieDepenseUpdatePage();
        expect(await categorieDepenseUpdatePage.getPageTitle()).to.eq('Create or edit a Categorie Depense');
        await categorieDepenseUpdatePage.cancel();
    });

    it('should create and save CategorieDepenses', async () => {
        const nbButtonsBeforeCreate = await categorieDepenseComponentsPage.countDeleteButtons();

        await categorieDepenseComponentsPage.clickOnCreateButton();
        await promise.all([categorieDepenseUpdatePage.setCodeInput('code'), categorieDepenseUpdatePage.setLibelleInput('libelle')]);
        expect(await categorieDepenseUpdatePage.getCodeInput()).to.eq('code');
        expect(await categorieDepenseUpdatePage.getLibelleInput()).to.eq('libelle');
        await categorieDepenseUpdatePage.save();
        expect(await categorieDepenseUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await categorieDepenseComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last CategorieDepense', async () => {
        const nbButtonsBeforeDelete = await categorieDepenseComponentsPage.countDeleteButtons();
        await categorieDepenseComponentsPage.clickOnLastDeleteButton();

        categorieDepenseDeleteDialog = new CategorieDepenseDeleteDialog();
        expect(await categorieDepenseDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Categorie Depense?');
        await categorieDepenseDeleteDialog.clickOnConfirmButton();

        expect(await categorieDepenseComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
