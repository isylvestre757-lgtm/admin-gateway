/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { PrestataireComponentsPage, PrestataireDeleteDialog, PrestataireUpdatePage } from './prestataire.page-object';

const expect = chai.expect;

describe('Prestataire e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let prestataireUpdatePage: PrestataireUpdatePage;
    let prestataireComponentsPage: PrestataireComponentsPage;
    /*let prestataireDeleteDialog: PrestataireDeleteDialog;*/

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Prestataires', async () => {
        await navBarPage.goToEntity('prestataire');
        prestataireComponentsPage = new PrestataireComponentsPage();
        await browser.wait(ec.visibilityOf(prestataireComponentsPage.title), 5000);
        expect(await prestataireComponentsPage.getTitle()).to.eq('Prestataires');
    });

    it('should load create Prestataire page', async () => {
        await prestataireComponentsPage.clickOnCreateButton();
        prestataireUpdatePage = new PrestataireUpdatePage();
        expect(await prestataireUpdatePage.getPageTitle()).to.eq('Create or edit a Prestataire');
        await prestataireUpdatePage.cancel();
    });

    /* it('should create and save Prestataires', async () => {
        const nbButtonsBeforeCreate = await prestataireComponentsPage.countDeleteButtons();

        await prestataireComponentsPage.clickOnCreateButton();
        await promise.all([
            prestataireUpdatePage.setCodeInput('code'),
            prestataireUpdatePage.setLibelleInput('libelle'),
            prestataireUpdatePage.setContactEmailInput('contactEmail'),
            prestataireUpdatePage.setSigleInput('sigle'),
            prestataireUpdatePage.setAdresseInput('adresse'),
            prestataireUpdatePage.setTelephoneInput('telephone'),
            prestataireUpdatePage.setFaxInput('fax'),
            prestataireUpdatePage.setEmailInput('email'),
            prestataireUpdatePage.setSitWebInput('sitWeb'),
            prestataireUpdatePage.setHoraireInput('horaire'),
            prestataireUpdatePage.setLatitudeInput('5'),
            prestataireUpdatePage.setLongitudeInput('5'),
            prestataireUpdatePage.setPrecisionInput('5'),
            prestataireUpdatePage.setAltitudeInput('5'),
            prestataireUpdatePage.setContactNomInput('contactNom'),
            prestataireUpdatePage.modePrestataireSelectLastOption(),
            prestataireUpdatePage.regionSelectLastOption(),
            prestataireUpdatePage.departementSelectLastOption(),
            prestataireUpdatePage.communeSelectLastOption(),
            prestataireUpdatePage.typePrestataireSelectLastOption(),
            prestataireUpdatePage.pyramideSanitaireSelectLastOption(),
        ]);
        expect(await prestataireUpdatePage.getCodeInput()).to.eq('code');
        expect(await prestataireUpdatePage.getLibelleInput()).to.eq('libelle');
        expect(await prestataireUpdatePage.getContactEmailInput()).to.eq('contactEmail');
        expect(await prestataireUpdatePage.getSigleInput()).to.eq('sigle');
        expect(await prestataireUpdatePage.getAdresseInput()).to.eq('adresse');
        expect(await prestataireUpdatePage.getTelephoneInput()).to.eq('telephone');
        expect(await prestataireUpdatePage.getFaxInput()).to.eq('fax');
        expect(await prestataireUpdatePage.getEmailInput()).to.eq('email');
        expect(await prestataireUpdatePage.getSitWebInput()).to.eq('sitWeb');
        expect(await prestataireUpdatePage.getHoraireInput()).to.eq('horaire');
        expect(await prestataireUpdatePage.getLatitudeInput()).to.eq('5');
        expect(await prestataireUpdatePage.getLongitudeInput()).to.eq('5');
        expect(await prestataireUpdatePage.getPrecisionInput()).to.eq('5');
        expect(await prestataireUpdatePage.getAltitudeInput()).to.eq('5');
        expect(await prestataireUpdatePage.getContactNomInput()).to.eq('contactNom');
        await prestataireUpdatePage.save();
        expect(await prestataireUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await prestataireComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });*/

    /* it('should delete last Prestataire', async () => {
        const nbButtonsBeforeDelete = await prestataireComponentsPage.countDeleteButtons();
        await prestataireComponentsPage.clickOnLastDeleteButton();

        prestataireDeleteDialog = new PrestataireDeleteDialog();
        expect(await prestataireDeleteDialog.getDialogTitle())
            .to.eq('Are you sure you want to delete this Prestataire?');
        await prestataireDeleteDialog.clickOnConfirmButton();

        expect(await prestataireComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });*/

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
