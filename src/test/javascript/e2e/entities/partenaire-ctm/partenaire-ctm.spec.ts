/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { PartenaireCtmComponentsPage, PartenaireCtmDeleteDialog, PartenaireCtmUpdatePage } from './partenaire-ctm.page-object';

const expect = chai.expect;

describe('PartenaireCtm e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let partenaireCtmUpdatePage: PartenaireCtmUpdatePage;
    let partenaireCtmComponentsPage: PartenaireCtmComponentsPage;
    let partenaireCtmDeleteDialog: PartenaireCtmDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load PartenaireCtms', async () => {
        await navBarPage.goToEntity('partenaire-ctm');
        partenaireCtmComponentsPage = new PartenaireCtmComponentsPage();
        expect(await partenaireCtmComponentsPage.getTitle()).to.eq('Partenaire Ctms');
    });

    it('should load create PartenaireCtm page', async () => {
        await partenaireCtmComponentsPage.clickOnCreateButton();
        partenaireCtmUpdatePage = new PartenaireCtmUpdatePage();
        expect(await partenaireCtmUpdatePage.getPageTitle()).to.eq('Create or edit a Partenaire Ctm');
        await partenaireCtmUpdatePage.cancel();
    });

    it('should create and save PartenaireCtms', async () => {
        const nbButtonsBeforeCreate = await partenaireCtmComponentsPage.countDeleteButtons();

        await partenaireCtmComponentsPage.clickOnCreateButton();
        await promise.all([
            partenaireCtmUpdatePage.setCodeInput('code'),
            partenaireCtmUpdatePage.setNameInput('name'),
            partenaireCtmUpdatePage.setDescriptionInput('description')
        ]);
        expect(await partenaireCtmUpdatePage.getCodeInput()).to.eq('code');
        expect(await partenaireCtmUpdatePage.getNameInput()).to.eq('name');
        expect(await partenaireCtmUpdatePage.getDescriptionInput()).to.eq('description');
        await partenaireCtmUpdatePage.save();
        expect(await partenaireCtmUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await partenaireCtmComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last PartenaireCtm', async () => {
        const nbButtonsBeforeDelete = await partenaireCtmComponentsPage.countDeleteButtons();
        await partenaireCtmComponentsPage.clickOnLastDeleteButton();

        partenaireCtmDeleteDialog = new PartenaireCtmDeleteDialog();
        expect(await partenaireCtmDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Partenaire Ctm?');
        await partenaireCtmDeleteDialog.clickOnConfirmButton();

        expect(await partenaireCtmComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
