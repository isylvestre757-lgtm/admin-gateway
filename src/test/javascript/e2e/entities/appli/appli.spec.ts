/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { AppliComponentsPage, AppliDeleteDialog, AppliUpdatePage } from './appli.page-object';

const expect = chai.expect;

describe('Appli e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let appliUpdatePage: AppliUpdatePage;
    let appliComponentsPage: AppliComponentsPage;
    let appliDeleteDialog: AppliDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Applis', async () => {
        await navBarPage.goToEntity('appli');
        appliComponentsPage = new AppliComponentsPage();
        expect(await appliComponentsPage.getTitle()).to.eq('Applis');
    });

    it('should load create Appli page', async () => {
        await appliComponentsPage.clickOnCreateButton();
        appliUpdatePage = new AppliUpdatePage();
        expect(await appliUpdatePage.getPageTitle()).to.eq('Create or edit a Appli');
        await appliUpdatePage.cancel();
    });

    it('should create and save Applis', async () => {
        const nbButtonsBeforeCreate = await appliComponentsPage.countDeleteButtons();

        await appliComponentsPage.clickOnCreateButton();
        await promise.all([appliUpdatePage.setNameInput('name'), appliUpdatePage.setDescriptionInput('description')]);
        expect(await appliUpdatePage.getNameInput()).to.eq('name');
        expect(await appliUpdatePage.getDescriptionInput()).to.eq('description');
        await appliUpdatePage.save();
        expect(await appliUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await appliComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last Appli', async () => {
        const nbButtonsBeforeDelete = await appliComponentsPage.countDeleteButtons();
        await appliComponentsPage.clickOnLastDeleteButton();

        appliDeleteDialog = new AppliDeleteDialog();
        expect(await appliDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Appli?');
        await appliDeleteDialog.clickOnConfirmButton();

        expect(await appliComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
