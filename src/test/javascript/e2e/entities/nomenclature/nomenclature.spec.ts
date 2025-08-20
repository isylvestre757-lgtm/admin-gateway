/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { NomenclatureComponentsPage, NomenclatureDeleteDialog, NomenclatureUpdatePage } from './nomenclature.page-object';

const expect = chai.expect;

describe('Nomenclature e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let nomenclatureUpdatePage: NomenclatureUpdatePage;
    let nomenclatureComponentsPage: NomenclatureComponentsPage;
    let nomenclatureDeleteDialog: NomenclatureDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Nomenclatures', async () => {
        await navBarPage.goToEntity('nomenclature');
        nomenclatureComponentsPage = new NomenclatureComponentsPage();
        expect(await nomenclatureComponentsPage.getTitle()).to.eq('Nomenclatures');
    });

    it('should load create Nomenclature page', async () => {
        await nomenclatureComponentsPage.clickOnCreateButton();
        nomenclatureUpdatePage = new NomenclatureUpdatePage();
        expect(await nomenclatureUpdatePage.getPageTitle()).to.eq('Create or edit a Nomenclature');
        await nomenclatureUpdatePage.cancel();
    });

    it('should create and save Nomenclatures', async () => {
        const nbButtonsBeforeCreate = await nomenclatureComponentsPage.countDeleteButtons();

        await nomenclatureComponentsPage.clickOnCreateButton();
        await promise.all([nomenclatureUpdatePage.setCodeInput('code'), nomenclatureUpdatePage.setLibelleInput('libelle')]);
        expect(await nomenclatureUpdatePage.getCodeInput()).to.eq('code');
        expect(await nomenclatureUpdatePage.getLibelleInput()).to.eq('libelle');
        await nomenclatureUpdatePage.save();
        expect(await nomenclatureUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await nomenclatureComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last Nomenclature', async () => {
        const nbButtonsBeforeDelete = await nomenclatureComponentsPage.countDeleteButtons();
        await nomenclatureComponentsPage.clickOnLastDeleteButton();

        nomenclatureDeleteDialog = new NomenclatureDeleteDialog();
        expect(await nomenclatureDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Nomenclature?');
        await nomenclatureDeleteDialog.clickOnConfirmButton();

        expect(await nomenclatureComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
