/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { AffectationComponentsPage, AffectationDeleteDialog, AffectationUpdatePage } from './affectation.page-object';

const expect = chai.expect;

describe('Affectation e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let affectationUpdatePage: AffectationUpdatePage;
    let affectationComponentsPage: AffectationComponentsPage;
    let affectationDeleteDialog: AffectationDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Affectations', async () => {
        await navBarPage.goToEntity('affectation');
        affectationComponentsPage = new AffectationComponentsPage();
        await browser.wait(ec.visibilityOf(affectationComponentsPage.title), 5000);
        expect(await affectationComponentsPage.getTitle()).to.eq('Affectations');
    });

    it('should load create Affectation page', async () => {
        await affectationComponentsPage.clickOnCreateButton();
        affectationUpdatePage = new AffectationUpdatePage();
        expect(await affectationUpdatePage.getPageTitle()).to.eq('Create or edit a Affectation');
        await affectationUpdatePage.cancel();
    });

    it('should create and save Affectations', async () => {
        const nbButtonsBeforeCreate = await affectationComponentsPage.countDeleteButtons();

        await affectationComponentsPage.clickOnCreateButton();
        await promise.all([
            affectationUpdatePage.setCodeStructureInput('codeStructure'),
            affectationUpdatePage.setCodeRoleInput('codeRole'),
            affectationUpdatePage.setUserIdInput('5')
        ]);
        expect(await affectationUpdatePage.getCodeStructureInput()).to.eq('codeStructure');
        expect(await affectationUpdatePage.getCodeRoleInput()).to.eq('codeRole');
        expect(await affectationUpdatePage.getUserIdInput()).to.eq('5');
        await affectationUpdatePage.save();
        expect(await affectationUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await affectationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last Affectation', async () => {
        const nbButtonsBeforeDelete = await affectationComponentsPage.countDeleteButtons();
        await affectationComponentsPage.clickOnLastDeleteButton();

        affectationDeleteDialog = new AffectationDeleteDialog();
        expect(await affectationDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Affectation?');
        await affectationDeleteDialog.clickOnConfirmButton();

        expect(await affectationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
