/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { ModePaiementComponentsPage, ModePaiementDeleteDialog, ModePaiementUpdatePage } from './mode-paiement.page-object';

const expect = chai.expect;

describe('ModePaiement e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let modePaiementUpdatePage: ModePaiementUpdatePage;
    let modePaiementComponentsPage: ModePaiementComponentsPage;
    let modePaiementDeleteDialog: ModePaiementDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load ModePaiements', async () => {
        await navBarPage.goToEntity('mode-paiement');
        modePaiementComponentsPage = new ModePaiementComponentsPage();
        expect(await modePaiementComponentsPage.getTitle()).to.eq('Mode Paiements');
    });

    it('should load create ModePaiement page', async () => {
        await modePaiementComponentsPage.clickOnCreateButton();
        modePaiementUpdatePage = new ModePaiementUpdatePage();
        expect(await modePaiementUpdatePage.getPageTitle()).to.eq('Create or edit a Mode Paiement');
        await modePaiementUpdatePage.cancel();
    });

    it('should create and save ModePaiements', async () => {
        const nbButtonsBeforeCreate = await modePaiementComponentsPage.countDeleteButtons();

        await modePaiementComponentsPage.clickOnCreateButton();
        await promise.all([
            modePaiementUpdatePage.setCodeInput('code'),
            modePaiementUpdatePage.setNameInput('name'),
            modePaiementUpdatePage.setParametresInput('parametres'),
            modePaiementUpdatePage.partenaireSelectLastOption()
        ]);
        expect(await modePaiementUpdatePage.getCodeInput()).to.eq('code');
        expect(await modePaiementUpdatePage.getNameInput()).to.eq('name');
        expect(await modePaiementUpdatePage.getParametresInput()).to.eq('parametres');
        await modePaiementUpdatePage.save();
        expect(await modePaiementUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await modePaiementComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last ModePaiement', async () => {
        const nbButtonsBeforeDelete = await modePaiementComponentsPage.countDeleteButtons();
        await modePaiementComponentsPage.clickOnLastDeleteButton();

        modePaiementDeleteDialog = new ModePaiementDeleteDialog();
        expect(await modePaiementDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Mode Paiement?');
        await modePaiementDeleteDialog.clickOnConfirmButton();

        expect(await modePaiementComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
