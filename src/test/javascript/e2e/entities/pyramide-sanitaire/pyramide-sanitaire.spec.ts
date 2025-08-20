/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import {
    PyramideSanitaireComponentsPage,
    PyramideSanitaireDeleteDialog,
    PyramideSanitaireUpdatePage
} from './pyramide-sanitaire.page-object';

const expect = chai.expect;

describe('PyramideSanitaire e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let pyramideSanitaireUpdatePage: PyramideSanitaireUpdatePage;
    let pyramideSanitaireComponentsPage: PyramideSanitaireComponentsPage;
    /*let pyramideSanitaireDeleteDialog: PyramideSanitaireDeleteDialog;*/

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load PyramideSanitaires', async () => {
        await navBarPage.goToEntity('pyramide-sanitaire');
        pyramideSanitaireComponentsPage = new PyramideSanitaireComponentsPage();
        await browser.wait(ec.visibilityOf(pyramideSanitaireComponentsPage.title), 5000);
        expect(await pyramideSanitaireComponentsPage.getTitle()).to.eq('Pyramide Sanitaires');
    });

    it('should load create PyramideSanitaire page', async () => {
        await pyramideSanitaireComponentsPage.clickOnCreateButton();
        pyramideSanitaireUpdatePage = new PyramideSanitaireUpdatePage();
        expect(await pyramideSanitaireUpdatePage.getPageTitle()).to.eq('Create or edit a Pyramide Sanitaire');
        await pyramideSanitaireUpdatePage.cancel();
    });

    /* it('should create and save PyramideSanitaires', async () => {
        const nbButtonsBeforeCreate = await pyramideSanitaireComponentsPage.countDeleteButtons();

        await pyramideSanitaireComponentsPage.clickOnCreateButton();
        await promise.all([
            pyramideSanitaireUpdatePage.setCodeInput('code'),
            pyramideSanitaireUpdatePage.setLibelleInput('libelle'),
            pyramideSanitaireUpdatePage.setContactNomInput('contactNom'),
            pyramideSanitaireUpdatePage.setContactTelephoneInput('contactTelephone'),
            pyramideSanitaireUpdatePage.setContactEmailInput('contactEmail'),
            pyramideSanitaireUpdatePage.setAdresseStructureInput('adresseStructure'),
            pyramideSanitaireUpdatePage.setTelephoneStructureInput('telephoneStructure'),
            pyramideSanitaireUpdatePage.setEmailStructureInput('emailStructure'),
            pyramideSanitaireUpdatePage.niveauSelectLastOption(),
            pyramideSanitaireUpdatePage.pyramideSanitaireSelectLastOption(),
            pyramideSanitaireUpdatePage.regionSelectLastOption(),
            pyramideSanitaireUpdatePage.departementSelectLastOption(),
        ]);
        expect(await pyramideSanitaireUpdatePage.getCodeInput()).to.eq('code');
        expect(await pyramideSanitaireUpdatePage.getLibelleInput()).to.eq('libelle');
        expect(await pyramideSanitaireUpdatePage.getContactNomInput()).to.eq('contactNom');
        expect(await pyramideSanitaireUpdatePage.getContactTelephoneInput()).to.eq('contactTelephone');
        expect(await pyramideSanitaireUpdatePage.getContactEmailInput()).to.eq('contactEmail');
        expect(await pyramideSanitaireUpdatePage.getAdresseStructureInput()).to.eq('adresseStructure');
        expect(await pyramideSanitaireUpdatePage.getTelephoneStructureInput()).to.eq('telephoneStructure');
        expect(await pyramideSanitaireUpdatePage.getEmailStructureInput()).to.eq('emailStructure');
        await pyramideSanitaireUpdatePage.save();
        expect(await pyramideSanitaireUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await pyramideSanitaireComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });*/

    /* it('should delete last PyramideSanitaire', async () => {
        const nbButtonsBeforeDelete = await pyramideSanitaireComponentsPage.countDeleteButtons();
        await pyramideSanitaireComponentsPage.clickOnLastDeleteButton();

        pyramideSanitaireDeleteDialog = new PyramideSanitaireDeleteDialog();
        expect(await pyramideSanitaireDeleteDialog.getDialogTitle())
            .to.eq('Are you sure you want to delete this Pyramide Sanitaire?');
        await pyramideSanitaireDeleteDialog.clickOnConfirmButton();

        expect(await pyramideSanitaireComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });*/

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
