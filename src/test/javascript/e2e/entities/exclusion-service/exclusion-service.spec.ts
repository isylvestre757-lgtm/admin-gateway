/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { ExclusionServiceComponentsPage, ExclusionServiceDeleteDialog, ExclusionServiceUpdatePage } from './exclusion-service.page-object';

const expect = chai.expect;

describe('ExclusionService e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let exclusionServiceUpdatePage: ExclusionServiceUpdatePage;
    let exclusionServiceComponentsPage: ExclusionServiceComponentsPage;
    let exclusionServiceDeleteDialog: ExclusionServiceDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load ExclusionServices', async () => {
        await navBarPage.goToEntity('exclusion-service');
        exclusionServiceComponentsPage = new ExclusionServiceComponentsPage();
        await browser.wait(ec.visibilityOf(exclusionServiceComponentsPage.title), 5000);
        expect(await exclusionServiceComponentsPage.getTitle()).to.eq('Exclusion Services');
    });

    it('should load create ExclusionService page', async () => {
        await exclusionServiceComponentsPage.clickOnCreateButton();
        exclusionServiceUpdatePage = new ExclusionServiceUpdatePage();
        expect(await exclusionServiceUpdatePage.getPageTitle()).to.eq('Create or edit a Exclusion Service');
        await exclusionServiceUpdatePage.cancel();
    });

    it('should create and save ExclusionServices', async () => {
        const nbButtonsBeforeCreate = await exclusionServiceComponentsPage.countDeleteButtons();

        await exclusionServiceComponentsPage.clickOnCreateButton();
        await promise.all([
            exclusionServiceUpdatePage.serviceOffertSelectLastOption(),
            exclusionServiceUpdatePage.typeAssureurSelectLastOption(),
            exclusionServiceUpdatePage.gestionnaireSelectLastOption()
        ]);
        await exclusionServiceUpdatePage.save();
        expect(await exclusionServiceUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await exclusionServiceComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last ExclusionService', async () => {
        const nbButtonsBeforeDelete = await exclusionServiceComponentsPage.countDeleteButtons();
        await exclusionServiceComponentsPage.clickOnLastDeleteButton();

        exclusionServiceDeleteDialog = new ExclusionServiceDeleteDialog();
        expect(await exclusionServiceDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Exclusion Service?');
        await exclusionServiceDeleteDialog.clickOnConfirmButton();

        expect(await exclusionServiceComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
