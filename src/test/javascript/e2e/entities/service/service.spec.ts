/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { ServiceComponentsPage, ServiceDeleteDialog, ServiceUpdatePage } from './service.page-object';

const expect = chai.expect;

describe('Service e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let serviceUpdatePage: ServiceUpdatePage;
    let serviceComponentsPage: ServiceComponentsPage;
    let serviceDeleteDialog: ServiceDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Services', async () => {
        await navBarPage.goToEntity('service');
        serviceComponentsPage = new ServiceComponentsPage();
        await browser.wait(ec.visibilityOf(serviceComponentsPage.title), 5000);
        expect(await serviceComponentsPage.getTitle()).to.eq('Services');
    });

    it('should load create Service page', async () => {
        await serviceComponentsPage.clickOnCreateButton();
        serviceUpdatePage = new ServiceUpdatePage();
        expect(await serviceUpdatePage.getPageTitle()).to.eq('Create or edit a Service');
        await serviceUpdatePage.cancel();
    });

    it('should create and save Services', async () => {
        const nbButtonsBeforeCreate = await serviceComponentsPage.countDeleteButtons();

        await serviceComponentsPage.clickOnCreateButton();
        await promise.all([
            serviceUpdatePage.setCodeInput('code'),
            serviceUpdatePage.setLibelleInput('libelle'),
            serviceUpdatePage.typeServiceSelectLastOption()
        ]);
        expect(await serviceUpdatePage.getCodeInput()).to.eq('code');
        expect(await serviceUpdatePage.getLibelleInput()).to.eq('libelle');
        await serviceUpdatePage.save();
        expect(await serviceUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await serviceComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last Service', async () => {
        const nbButtonsBeforeDelete = await serviceComponentsPage.countDeleteButtons();
        await serviceComponentsPage.clickOnLastDeleteButton();

        serviceDeleteDialog = new ServiceDeleteDialog();
        expect(await serviceDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Service?');
        await serviceDeleteDialog.clickOnConfirmButton();

        expect(await serviceComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
