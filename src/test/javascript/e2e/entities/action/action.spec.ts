/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { ActionComponentsPage, ActionDeleteDialog, ActionUpdatePage } from './action.page-object';

const expect = chai.expect;

describe('Action e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let actionUpdatePage: ActionUpdatePage;
    let actionComponentsPage: ActionComponentsPage;
    let actionDeleteDialog: ActionDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Actions', async () => {
        await navBarPage.goToEntity('action');
        actionComponentsPage = new ActionComponentsPage();
        expect(await actionComponentsPage.getTitle()).to.eq('Actions');
    });

    it('should load create Action page', async () => {
        await actionComponentsPage.clickOnCreateButton();
        actionUpdatePage = new ActionUpdatePage();
        expect(await actionUpdatePage.getPageTitle()).to.eq('Create or edit a Action');
        await actionUpdatePage.cancel();
    });

    it('should create and save Actions', async () => {
        const nbButtonsBeforeCreate = await actionComponentsPage.countDeleteButtons();

        await actionComponentsPage.clickOnCreateButton();
        await promise.all([
            actionUpdatePage.setCodeInput('code'),
            actionUpdatePage.setLibelleInput('libelle'),
            actionUpdatePage.setDescriptionInput('description'),
            actionUpdatePage.fonctionaliteSelectLastOption()
        ]);
        expect(await actionUpdatePage.getCodeInput()).to.eq('code');
        expect(await actionUpdatePage.getLibelleInput()).to.eq('libelle');
        expect(await actionUpdatePage.getDescriptionInput()).to.eq('description');
        await actionUpdatePage.save();
        expect(await actionUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await actionComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last Action', async () => {
        const nbButtonsBeforeDelete = await actionComponentsPage.countDeleteButtons();
        await actionComponentsPage.clickOnLastDeleteButton();

        actionDeleteDialog = new ActionDeleteDialog();
        expect(await actionDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Action?');
        await actionDeleteDialog.clickOnConfirmButton();

        expect(await actionComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
