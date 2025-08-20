/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import {
    CategorieOperationComponentsPage,
    CategorieOperationDeleteDialog,
    CategorieOperationUpdatePage
} from './categorie-operation.page-object';

const expect = chai.expect;

describe('CategorieOperation e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let categorieOperationUpdatePage: CategorieOperationUpdatePage;
    let categorieOperationComponentsPage: CategorieOperationComponentsPage;
    let categorieOperationDeleteDialog: CategorieOperationDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load CategorieOperations', async () => {
        await navBarPage.goToEntity('categorie-operation');
        categorieOperationComponentsPage = new CategorieOperationComponentsPage();
        await browser.wait(ec.visibilityOf(categorieOperationComponentsPage.title), 5000);
        expect(await categorieOperationComponentsPage.getTitle()).to.eq('Categorie Operations');
    });

    it('should load create CategorieOperation page', async () => {
        await categorieOperationComponentsPage.clickOnCreateButton();
        categorieOperationUpdatePage = new CategorieOperationUpdatePage();
        expect(await categorieOperationUpdatePage.getPageTitle()).to.eq('Create or edit a Categorie Operation');
        await categorieOperationUpdatePage.cancel();
    });

    it('should create and save CategorieOperations', async () => {
        const nbButtonsBeforeCreate = await categorieOperationComponentsPage.countDeleteButtons();

        await categorieOperationComponentsPage.clickOnCreateButton();
        await promise.all([categorieOperationUpdatePage.setCodeInput('code'), categorieOperationUpdatePage.setLibelleInput('libelle')]);
        expect(await categorieOperationUpdatePage.getCodeInput()).to.eq('code');
        expect(await categorieOperationUpdatePage.getLibelleInput()).to.eq('libelle');
        await categorieOperationUpdatePage.save();
        expect(await categorieOperationUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await categorieOperationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last CategorieOperation', async () => {
        const nbButtonsBeforeDelete = await categorieOperationComponentsPage.countDeleteButtons();
        await categorieOperationComponentsPage.clickOnLastDeleteButton();

        categorieOperationDeleteDialog = new CategorieOperationDeleteDialog();
        expect(await categorieOperationDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Categorie Operation?');
        await categorieOperationDeleteDialog.clickOnConfirmButton();

        expect(await categorieOperationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
