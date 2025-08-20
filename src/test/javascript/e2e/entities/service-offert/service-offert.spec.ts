/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { ServiceOffertComponentsPage, ServiceOffertDeleteDialog, ServiceOffertUpdatePage } from './service-offert.page-object';

const expect = chai.expect;

describe('ServiceOffert e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let serviceOffertUpdatePage: ServiceOffertUpdatePage;
    let serviceOffertComponentsPage: ServiceOffertComponentsPage;
    let serviceOffertDeleteDialog: ServiceOffertDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load ServiceOfferts', async () => {
        await navBarPage.goToEntity('service-offert');
        serviceOffertComponentsPage = new ServiceOffertComponentsPage();
        await browser.wait(ec.visibilityOf(serviceOffertComponentsPage.title), 5000);
        expect(await serviceOffertComponentsPage.getTitle()).to.eq('Service Offerts');
    });

    it('should load create ServiceOffert page', async () => {
        await serviceOffertComponentsPage.clickOnCreateButton();
        serviceOffertUpdatePage = new ServiceOffertUpdatePage();
        expect(await serviceOffertUpdatePage.getPageTitle()).to.eq('Create or edit a Service Offert');
        await serviceOffertUpdatePage.cancel();
    });

    it('should create and save ServiceOfferts', async () => {
        const nbButtonsBeforeCreate = await serviceOffertComponentsPage.countDeleteButtons();

        await serviceOffertComponentsPage.clickOnCreateButton();
        await promise.all([
            serviceOffertUpdatePage.setCodeInput('code'),
            serviceOffertUpdatePage.setLibelleInput('libelle'),
            serviceOffertUpdatePage.typeServiceSelectLastOption()
        ]);
        expect(await serviceOffertUpdatePage.getCodeInput()).to.eq('code');
        expect(await serviceOffertUpdatePage.getLibelleInput()).to.eq('libelle');
        await serviceOffertUpdatePage.save();
        expect(await serviceOffertUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await serviceOffertComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last ServiceOffert', async () => {
        const nbButtonsBeforeDelete = await serviceOffertComponentsPage.countDeleteButtons();
        await serviceOffertComponentsPage.clickOnLastDeleteButton();

        serviceOffertDeleteDialog = new ServiceOffertDeleteDialog();
        expect(await serviceOffertDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Service Offert?');
        await serviceOffertDeleteDialog.clickOnConfirmButton();

        expect(await serviceOffertComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
