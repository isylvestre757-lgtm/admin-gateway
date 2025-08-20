/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { MedicamentComponentsPage, MedicamentDeleteDialog, MedicamentUpdatePage } from './medicament.page-object';

const expect = chai.expect;

describe('Medicament e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let medicamentUpdatePage: MedicamentUpdatePage;
    let medicamentComponentsPage: MedicamentComponentsPage;
    let medicamentDeleteDialog: MedicamentDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Medicaments', async () => {
        await navBarPage.goToEntity('medicament');
        medicamentComponentsPage = new MedicamentComponentsPage();
        expect(await medicamentComponentsPage.getTitle()).to.eq('Medicaments');
    });

    it('should load create Medicament page', async () => {
        await medicamentComponentsPage.clickOnCreateButton();
        medicamentUpdatePage = new MedicamentUpdatePage();
        expect(await medicamentUpdatePage.getPageTitle()).to.eq('Create or edit a Medicament');
        await medicamentUpdatePage.cancel();
    });

    it('should create and save Medicaments', async () => {
        const nbButtonsBeforeCreate = await medicamentComponentsPage.countDeleteButtons();

        await medicamentComponentsPage.clickOnCreateButton();
        await promise.all([
            medicamentUpdatePage.setCodeInput('code'),
            medicamentUpdatePage.setLibelleInput('libelle'),
            medicamentUpdatePage.nomenclatureSelectLastOption()
        ]);
        expect(await medicamentUpdatePage.getCodeInput()).to.eq('code');
        expect(await medicamentUpdatePage.getLibelleInput()).to.eq('libelle');
        await medicamentUpdatePage.save();
        expect(await medicamentUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await medicamentComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last Medicament', async () => {
        const nbButtonsBeforeDelete = await medicamentComponentsPage.countDeleteButtons();
        await medicamentComponentsPage.clickOnLastDeleteButton();

        medicamentDeleteDialog = new MedicamentDeleteDialog();
        expect(await medicamentDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Medicament?');
        await medicamentDeleteDialog.clickOnConfirmButton();

        expect(await medicamentComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
