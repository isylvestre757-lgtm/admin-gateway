/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, protractor, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../../page-objects/jhi-page-objects';

import { SpecialiteComponentsPage, SpecialiteDeleteDialog, SpecialiteUpdatePage } from './specialite.page-object';

const expect = chai.expect;

describe('Specialite e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let specialiteUpdatePage: SpecialiteUpdatePage;
    let specialiteComponentsPage: SpecialiteComponentsPage;
    let specialiteDeleteDialog: SpecialiteDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Specialites', async () => {
        await navBarPage.goToEntity('specialite');
        specialiteComponentsPage = new SpecialiteComponentsPage();
        await browser.wait(ec.visibilityOf(specialiteComponentsPage.title), 5000);
        expect(await specialiteComponentsPage.getTitle()).to.eq('Specialites');
    });

    it('should load create Specialite page', async () => {
        await specialiteComponentsPage.clickOnCreateButton();
        specialiteUpdatePage = new SpecialiteUpdatePage();
        expect(await specialiteUpdatePage.getPageTitle()).to.eq('Create or edit a Specialite');
        await specialiteUpdatePage.cancel();
    });

    it('should create and save Specialites', async () => {
        const nbButtonsBeforeCreate = await specialiteComponentsPage.countDeleteButtons();

        await specialiteComponentsPage.clickOnCreateButton();
        await promise.all([
            specialiteUpdatePage.setCodeInput('code'),
            specialiteUpdatePage.setLibelleInput('libelle'),
            specialiteUpdatePage.etatSelectLastOption(),
            specialiteUpdatePage.setDateCreationInput('01/01/2001' + protractor.Key.TAB + '02:30AM'),
            specialiteUpdatePage.setIdUserInsertInput('5'),
            specialiteUpdatePage.setDateLastUpdateInput('01/01/2001' + protractor.Key.TAB + '02:30AM'),
            specialiteUpdatePage.setIdLastUserUpdateInput('5'),
            specialiteUpdatePage.setDateDeleteInput('01/01/2001' + protractor.Key.TAB + '02:30AM'),
            specialiteUpdatePage.setIdLastUserDeleteInput('5')
        ]);
        expect(await specialiteUpdatePage.getCodeInput()).to.eq('code');
        expect(await specialiteUpdatePage.getLibelleInput()).to.eq('libelle');
        expect(await specialiteUpdatePage.getDateCreationInput()).to.contain('2001-01-01T02:30');
        expect(await specialiteUpdatePage.getIdUserInsertInput()).to.eq('5');
        expect(await specialiteUpdatePage.getDateLastUpdateInput()).to.contain('2001-01-01T02:30');
        expect(await specialiteUpdatePage.getIdLastUserUpdateInput()).to.eq('5');
        expect(await specialiteUpdatePage.getDateDeleteInput()).to.contain('2001-01-01T02:30');
        expect(await specialiteUpdatePage.getIdLastUserDeleteInput()).to.eq('5');
        await specialiteUpdatePage.save();
        expect(await specialiteUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await specialiteComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last Specialite', async () => {
        const nbButtonsBeforeDelete = await specialiteComponentsPage.countDeleteButtons();
        await specialiteComponentsPage.clickOnLastDeleteButton();

        specialiteDeleteDialog = new SpecialiteDeleteDialog();
        expect(await specialiteDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Specialite?');
        await specialiteDeleteDialog.clickOnConfirmButton();

        expect(await specialiteComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
