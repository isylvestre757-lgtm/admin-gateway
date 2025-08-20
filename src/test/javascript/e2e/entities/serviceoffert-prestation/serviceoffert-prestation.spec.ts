/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import {
    ServiceoffertPrestationComponentsPage,
    ServiceoffertPrestationDeleteDialog,
    ServiceoffertPrestationUpdatePage
} from './serviceoffert-prestation.page-object';

const expect = chai.expect;

describe('ServiceoffertPrestation e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let serviceoffertPrestationUpdatePage: ServiceoffertPrestationUpdatePage;
    let serviceoffertPrestationComponentsPage: ServiceoffertPrestationComponentsPage;
    let serviceoffertPrestationDeleteDialog: ServiceoffertPrestationDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load ServiceoffertPrestations', async () => {
        await navBarPage.goToEntity('serviceoffert-prestation');
        serviceoffertPrestationComponentsPage = new ServiceoffertPrestationComponentsPage();
        await browser.wait(ec.visibilityOf(serviceoffertPrestationComponentsPage.title), 5000);
        expect(await serviceoffertPrestationComponentsPage.getTitle()).to.eq('Serviceoffert Prestations');
    });

    it('should load create ServiceoffertPrestation page', async () => {
        await serviceoffertPrestationComponentsPage.clickOnCreateButton();
        serviceoffertPrestationUpdatePage = new ServiceoffertPrestationUpdatePage();
        expect(await serviceoffertPrestationUpdatePage.getPageTitle()).to.eq('Create or edit a Serviceoffert Prestation');
        await serviceoffertPrestationUpdatePage.cancel();
    });

    it('should create and save ServiceoffertPrestations', async () => {
        const nbButtonsBeforeCreate = await serviceoffertPrestationComponentsPage.countDeleteButtons();

        await serviceoffertPrestationComponentsPage.clickOnCreateButton();
        await promise.all([
            serviceoffertPrestationUpdatePage.serviceOffertSelectLastOption(),
            serviceoffertPrestationUpdatePage.prestationSelectLastOption()
        ]);
        await serviceoffertPrestationUpdatePage.save();
        expect(await serviceoffertPrestationUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await serviceoffertPrestationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last ServiceoffertPrestation', async () => {
        const nbButtonsBeforeDelete = await serviceoffertPrestationComponentsPage.countDeleteButtons();
        await serviceoffertPrestationComponentsPage.clickOnLastDeleteButton();

        serviceoffertPrestationDeleteDialog = new ServiceoffertPrestationDeleteDialog();
        expect(await serviceoffertPrestationDeleteDialog.getDialogTitle()).to.eq(
            'Are you sure you want to delete this Serviceoffert Prestation?'
        );
        await serviceoffertPrestationDeleteDialog.clickOnConfirmButton();

        expect(await serviceoffertPrestationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
