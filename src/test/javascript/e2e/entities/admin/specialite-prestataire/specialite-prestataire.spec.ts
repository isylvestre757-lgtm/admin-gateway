/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, protractor, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../../page-objects/jhi-page-objects';

import {
    SpecialitePrestataireComponentsPage,
    SpecialitePrestataireDeleteDialog,
    SpecialitePrestataireUpdatePage
} from './specialite-prestataire.page-object';

const expect = chai.expect;

describe('SpecialitePrestataire e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let specialitePrestataireUpdatePage: SpecialitePrestataireUpdatePage;
    let specialitePrestataireComponentsPage: SpecialitePrestataireComponentsPage;
    let specialitePrestataireDeleteDialog: SpecialitePrestataireDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load SpecialitePrestataires', async () => {
        await navBarPage.goToEntity('specialite-prestataire');
        specialitePrestataireComponentsPage = new SpecialitePrestataireComponentsPage();
        await browser.wait(ec.visibilityOf(specialitePrestataireComponentsPage.title), 5000);
        expect(await specialitePrestataireComponentsPage.getTitle()).to.eq('Specialite Prestataires');
    });

    it('should load create SpecialitePrestataire page', async () => {
        await specialitePrestataireComponentsPage.clickOnCreateButton();
        specialitePrestataireUpdatePage = new SpecialitePrestataireUpdatePage();
        expect(await specialitePrestataireUpdatePage.getPageTitle()).to.eq('Create or edit a Specialite Prestataire');
        await specialitePrestataireUpdatePage.cancel();
    });

    it('should create and save SpecialitePrestataires', async () => {
        const nbButtonsBeforeCreate = await specialitePrestataireComponentsPage.countDeleteButtons();

        await specialitePrestataireComponentsPage.clickOnCreateButton();
        await promise.all([
            specialitePrestataireUpdatePage.etatSelectLastOption(),
            specialitePrestataireUpdatePage.setDateCreationInput('01/01/2001' + protractor.Key.TAB + '02:30AM'),
            specialitePrestataireUpdatePage.setIdUserInsertInput('5'),
            specialitePrestataireUpdatePage.setDateLastUpdateInput('01/01/2001' + protractor.Key.TAB + '02:30AM'),
            specialitePrestataireUpdatePage.setIdLastUserUpdateInput('5'),
            specialitePrestataireUpdatePage.specialiteSelectLastOption(),
            specialitePrestataireUpdatePage.prestataireSelectLastOption()
        ]);
        expect(await specialitePrestataireUpdatePage.getDateCreationInput()).to.contain('2001-01-01T02:30');
        expect(await specialitePrestataireUpdatePage.getIdUserInsertInput()).to.eq('5');
        expect(await specialitePrestataireUpdatePage.getDateLastUpdateInput()).to.contain('2001-01-01T02:30');
        expect(await specialitePrestataireUpdatePage.getIdLastUserUpdateInput()).to.eq('5');
        await specialitePrestataireUpdatePage.save();
        expect(await specialitePrestataireUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await specialitePrestataireComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last SpecialitePrestataire', async () => {
        const nbButtonsBeforeDelete = await specialitePrestataireComponentsPage.countDeleteButtons();
        await specialitePrestataireComponentsPage.clickOnLastDeleteButton();

        specialitePrestataireDeleteDialog = new SpecialitePrestataireDeleteDialog();
        expect(await specialitePrestataireDeleteDialog.getDialogTitle()).to.eq(
            'Are you sure you want to delete this Specialite Prestataire?'
        );
        await specialitePrestataireDeleteDialog.clickOnConfirmButton();

        expect(await specialitePrestataireComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
