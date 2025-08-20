/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import {
    ServiceoffertMedicamentComponentsPage,
    ServiceoffertMedicamentDeleteDialog,
    ServiceoffertMedicamentUpdatePage
} from './serviceoffert-medicament.page-object';

const expect = chai.expect;

describe('ServiceoffertMedicament e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let serviceoffertMedicamentUpdatePage: ServiceoffertMedicamentUpdatePage;
    let serviceoffertMedicamentComponentsPage: ServiceoffertMedicamentComponentsPage;
    let serviceoffertMedicamentDeleteDialog: ServiceoffertMedicamentDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load ServiceoffertMedicaments', async () => {
        await navBarPage.goToEntity('serviceoffert-medicament');
        serviceoffertMedicamentComponentsPage = new ServiceoffertMedicamentComponentsPage();
        await browser.wait(ec.visibilityOf(serviceoffertMedicamentComponentsPage.title), 5000);
        expect(await serviceoffertMedicamentComponentsPage.getTitle()).to.eq('Serviceoffert Medicaments');
    });

    it('should load create ServiceoffertMedicament page', async () => {
        await serviceoffertMedicamentComponentsPage.clickOnCreateButton();
        serviceoffertMedicamentUpdatePage = new ServiceoffertMedicamentUpdatePage();
        expect(await serviceoffertMedicamentUpdatePage.getPageTitle()).to.eq('Create or edit a Serviceoffert Medicament');
        await serviceoffertMedicamentUpdatePage.cancel();
    });

    it('should create and save ServiceoffertMedicaments', async () => {
        const nbButtonsBeforeCreate = await serviceoffertMedicamentComponentsPage.countDeleteButtons();

        await serviceoffertMedicamentComponentsPage.clickOnCreateButton();
        await promise.all([
            serviceoffertMedicamentUpdatePage.serviceOffertSelectLastOption(),
            serviceoffertMedicamentUpdatePage.medicamentSelectLastOption()
        ]);
        await serviceoffertMedicamentUpdatePage.save();
        expect(await serviceoffertMedicamentUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await serviceoffertMedicamentComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last ServiceoffertMedicament', async () => {
        const nbButtonsBeforeDelete = await serviceoffertMedicamentComponentsPage.countDeleteButtons();
        await serviceoffertMedicamentComponentsPage.clickOnLastDeleteButton();

        serviceoffertMedicamentDeleteDialog = new ServiceoffertMedicamentDeleteDialog();
        expect(await serviceoffertMedicamentDeleteDialog.getDialogTitle()).to.eq(
            'Are you sure you want to delete this Serviceoffert Medicament?'
        );
        await serviceoffertMedicamentDeleteDialog.clickOnConfirmButton();

        expect(await serviceoffertMedicamentComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
