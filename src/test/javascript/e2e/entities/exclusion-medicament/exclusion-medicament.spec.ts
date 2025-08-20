/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import {
    ExclusionMedicamentComponentsPage,
    ExclusionMedicamentDeleteDialog,
    ExclusionMedicamentUpdatePage
} from './exclusion-medicament.page-object';

const expect = chai.expect;

describe('ExclusionMedicament e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let exclusionMedicamentUpdatePage: ExclusionMedicamentUpdatePage;
    let exclusionMedicamentComponentsPage: ExclusionMedicamentComponentsPage;
    let exclusionMedicamentDeleteDialog: ExclusionMedicamentDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load ExclusionMedicaments', async () => {
        await navBarPage.goToEntity('exclusion-medicament');
        exclusionMedicamentComponentsPage = new ExclusionMedicamentComponentsPage();
        await browser.wait(ec.visibilityOf(exclusionMedicamentComponentsPage.title), 5000);
        expect(await exclusionMedicamentComponentsPage.getTitle()).to.eq('Exclusion Medicaments');
    });

    it('should load create ExclusionMedicament page', async () => {
        await exclusionMedicamentComponentsPage.clickOnCreateButton();
        exclusionMedicamentUpdatePage = new ExclusionMedicamentUpdatePage();
        expect(await exclusionMedicamentUpdatePage.getPageTitle()).to.eq('Create or edit a Exclusion Medicament');
        await exclusionMedicamentUpdatePage.cancel();
    });

    it('should create and save ExclusionMedicaments', async () => {
        const nbButtonsBeforeCreate = await exclusionMedicamentComponentsPage.countDeleteButtons();

        await exclusionMedicamentComponentsPage.clickOnCreateButton();
        await promise.all([
            exclusionMedicamentUpdatePage.medicamentSelectLastOption(),
            exclusionMedicamentUpdatePage.typeAssureurSelectLastOption()
        ]);
        await exclusionMedicamentUpdatePage.save();
        expect(await exclusionMedicamentUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await exclusionMedicamentComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last ExclusionMedicament', async () => {
        const nbButtonsBeforeDelete = await exclusionMedicamentComponentsPage.countDeleteButtons();
        await exclusionMedicamentComponentsPage.clickOnLastDeleteButton();

        exclusionMedicamentDeleteDialog = new ExclusionMedicamentDeleteDialog();
        expect(await exclusionMedicamentDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Exclusion Medicament?');
        await exclusionMedicamentDeleteDialog.clickOnConfirmButton();

        expect(await exclusionMedicamentComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
