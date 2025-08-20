/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { PersonneComponentsPage, PersonneDeleteDialog, PersonneUpdatePage } from './personne.page-object';

const expect = chai.expect;

describe('Personne e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let personneUpdatePage: PersonneUpdatePage;
    let personneComponentsPage: PersonneComponentsPage;
    let personneDeleteDialog: PersonneDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Personnes', async () => {
        await navBarPage.goToEntity('personne');
        personneComponentsPage = new PersonneComponentsPage();
        expect(await personneComponentsPage.getTitle()).to.eq('Personnes');
    });

    it('should load create Personne page', async () => {
        await personneComponentsPage.clickOnCreateButton();
        personneUpdatePage = new PersonneUpdatePage();
        expect(await personneUpdatePage.getPageTitle()).to.eq('Create or edit a Personne');
        await personneUpdatePage.cancel();
    });

    it('should create and save Personnes', async () => {
        const nbButtonsBeforeCreate = await personneComponentsPage.countDeleteButtons();

        await personneComponentsPage.clickOnCreateButton();
        await promise.all([
            personneUpdatePage.setNomInput('nom'),
            personneUpdatePage.setPrenomInput('prenom'),
            personneUpdatePage.sexeSelectLastOption(),
            personneUpdatePage.setTelephoneInput('telephone'),
            personneUpdatePage.setEmailInput('email'),
            personneUpdatePage.setCinInput('cin'),
            personneUpdatePage.setMatriculeInput('matricule'),
            personneUpdatePage.setLieuNaissanceInput('lieuNaissance'),
            personneUpdatePage.setDateNaissanceInput('2000-12-31'),
            personneUpdatePage.setFonctionInput('fonction')
        ]);
        expect(await personneUpdatePage.getNomInput()).to.eq('nom');
        expect(await personneUpdatePage.getPrenomInput()).to.eq('prenom');
        expect(await personneUpdatePage.getTelephoneInput()).to.eq('telephone');
        expect(await personneUpdatePage.getEmailInput()).to.eq('email');
        expect(await personneUpdatePage.getCinInput()).to.eq('cin');
        expect(await personneUpdatePage.getMatriculeInput()).to.eq('matricule');
        expect(await personneUpdatePage.getLieuNaissanceInput()).to.eq('lieuNaissance');
        expect(await personneUpdatePage.getDateNaissanceInput()).to.eq('2000-12-31');
        expect(await personneUpdatePage.getFonctionInput()).to.eq('fonction');
        await personneUpdatePage.save();
        expect(await personneUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await personneComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last Personne', async () => {
        const nbButtonsBeforeDelete = await personneComponentsPage.countDeleteButtons();
        await personneComponentsPage.clickOnLastDeleteButton();

        personneDeleteDialog = new PersonneDeleteDialog();
        expect(await personneDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Personne?');
        await personneDeleteDialog.clickOnConfirmButton();

        expect(await personneComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
