/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import {
    ExclusionPrestationComponentsPage,
    ExclusionPrestationDeleteDialog,
    ExclusionPrestationUpdatePage
} from './exclusion-prestation.page-object';

const expect = chai.expect;

describe('ExclusionPrestation e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let exclusionPrestationUpdatePage: ExclusionPrestationUpdatePage;
    let exclusionPrestationComponentsPage: ExclusionPrestationComponentsPage;
    let exclusionPrestationDeleteDialog: ExclusionPrestationDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load ExclusionPrestations', async () => {
        await navBarPage.goToEntity('exclusion-prestation');
        exclusionPrestationComponentsPage = new ExclusionPrestationComponentsPage();
        await browser.wait(ec.visibilityOf(exclusionPrestationComponentsPage.title), 5000);
        expect(await exclusionPrestationComponentsPage.getTitle()).to.eq('Exclusion Prestations');
    });

    it('should load create ExclusionPrestation page', async () => {
        await exclusionPrestationComponentsPage.clickOnCreateButton();
        exclusionPrestationUpdatePage = new ExclusionPrestationUpdatePage();
        expect(await exclusionPrestationUpdatePage.getPageTitle()).to.eq('Create or edit a Exclusion Prestation');
        await exclusionPrestationUpdatePage.cancel();
    });

    it('should create and save ExclusionPrestations', async () => {
        const nbButtonsBeforeCreate = await exclusionPrestationComponentsPage.countDeleteButtons();

        await exclusionPrestationComponentsPage.clickOnCreateButton();
        await promise.all([
            exclusionPrestationUpdatePage.prestationSelectLastOption(),
            exclusionPrestationUpdatePage.typeAssureurSelectLastOption()
        ]);
        await exclusionPrestationUpdatePage.save();
        expect(await exclusionPrestationUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await exclusionPrestationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last ExclusionPrestation', async () => {
        const nbButtonsBeforeDelete = await exclusionPrestationComponentsPage.countDeleteButtons();
        await exclusionPrestationComponentsPage.clickOnLastDeleteButton();

        exclusionPrestationDeleteDialog = new ExclusionPrestationDeleteDialog();
        expect(await exclusionPrestationDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Exclusion Prestation?');
        await exclusionPrestationDeleteDialog.clickOnConfirmButton();

        expect(await exclusionPrestationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
