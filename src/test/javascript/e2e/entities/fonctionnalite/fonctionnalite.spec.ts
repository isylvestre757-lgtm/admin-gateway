/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { FonctionnaliteComponentsPage, FonctionnaliteDeleteDialog, FonctionnaliteUpdatePage } from './fonctionnalite.page-object';

const expect = chai.expect;

describe('Fonctionnalite e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let fonctionnaliteUpdatePage: FonctionnaliteUpdatePage;
    let fonctionnaliteComponentsPage: FonctionnaliteComponentsPage;
    let fonctionnaliteDeleteDialog: FonctionnaliteDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Fonctionnalites', async () => {
        await navBarPage.goToEntity('fonctionnalite');
        fonctionnaliteComponentsPage = new FonctionnaliteComponentsPage();
        expect(await fonctionnaliteComponentsPage.getTitle()).to.eq('Fonctionnalites');
    });

    it('should load create Fonctionnalite page', async () => {
        await fonctionnaliteComponentsPage.clickOnCreateButton();
        fonctionnaliteUpdatePage = new FonctionnaliteUpdatePage();
        expect(await fonctionnaliteUpdatePage.getPageTitle()).to.eq('Create or edit a Fonctionnalite');
        await fonctionnaliteUpdatePage.cancel();
    });

    it('should create and save Fonctionnalites', async () => {
        const nbButtonsBeforeCreate = await fonctionnaliteComponentsPage.countDeleteButtons();

        await fonctionnaliteComponentsPage.clickOnCreateButton();
        await promise.all([
            fonctionnaliteUpdatePage.setCodeInput('code'),
            fonctionnaliteUpdatePage.setLibelleInput('libelle'),
            fonctionnaliteUpdatePage.setDescriptionInput('description'),
            fonctionnaliteUpdatePage.moduleSelectLastOption()
        ]);
        expect(await fonctionnaliteUpdatePage.getCodeInput()).to.eq('code');
        expect(await fonctionnaliteUpdatePage.getLibelleInput()).to.eq('libelle');
        expect(await fonctionnaliteUpdatePage.getDescriptionInput()).to.eq('description');
        await fonctionnaliteUpdatePage.save();
        expect(await fonctionnaliteUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await fonctionnaliteComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last Fonctionnalite', async () => {
        const nbButtonsBeforeDelete = await fonctionnaliteComponentsPage.countDeleteButtons();
        await fonctionnaliteComponentsPage.clickOnLastDeleteButton();

        fonctionnaliteDeleteDialog = new FonctionnaliteDeleteDialog();
        expect(await fonctionnaliteDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Fonctionnalite?');
        await fonctionnaliteDeleteDialog.clickOnConfirmButton();

        expect(await fonctionnaliteComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
