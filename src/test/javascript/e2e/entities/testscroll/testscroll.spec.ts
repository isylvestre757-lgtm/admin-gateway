/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { TestscrollComponentsPage, TestscrollDeleteDialog, TestscrollUpdatePage } from './testscroll.page-object';

const expect = chai.expect;

describe('Testscroll e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let testscrollUpdatePage: TestscrollUpdatePage;
    let testscrollComponentsPage: TestscrollComponentsPage;
    let testscrollDeleteDialog: TestscrollDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Testscrolls', async () => {
        await navBarPage.goToEntity('testscroll');
        testscrollComponentsPage = new TestscrollComponentsPage();
        await browser.wait(ec.visibilityOf(testscrollComponentsPage.title), 5000);
        expect(await testscrollComponentsPage.getTitle()).to.eq('Testscrolls');
    });

    it('should load create Testscroll page', async () => {
        await testscrollComponentsPage.clickOnCreateButton();
        testscrollUpdatePage = new TestscrollUpdatePage();
        expect(await testscrollUpdatePage.getPageTitle()).to.eq('Create or edit a Testscroll');
        await testscrollUpdatePage.cancel();
    });

    it('should create and save Testscrolls', async () => {
        const nbButtonsBeforeCreate = await testscrollComponentsPage.countDeleteButtons();

        await testscrollComponentsPage.clickOnCreateButton();
        await promise.all([testscrollUpdatePage.setCodeInput('code')]);
        expect(await testscrollUpdatePage.getCodeInput()).to.eq('code');
        await testscrollUpdatePage.save();
        expect(await testscrollUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await testscrollComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last Testscroll', async () => {
        const nbButtonsBeforeDelete = await testscrollComponentsPage.countDeleteButtons();
        await testscrollComponentsPage.clickOnLastDeleteButton();

        testscrollDeleteDialog = new TestscrollDeleteDialog();
        expect(await testscrollDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Testscroll?');
        await testscrollDeleteDialog.clickOnConfirmButton();

        expect(await testscrollComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
