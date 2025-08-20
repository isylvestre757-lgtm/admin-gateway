/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, protractor, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { UtilisateurComponentsPage, UtilisateurDeleteDialog, UtilisateurUpdatePage } from './utilisateur.page-object';

const expect = chai.expect;

describe('Utilisateur e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let utilisateurUpdatePage: UtilisateurUpdatePage;
    let utilisateurComponentsPage: UtilisateurComponentsPage;
    let utilisateurDeleteDialog: UtilisateurDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Utilisateurs', async () => {
        await navBarPage.goToEntity('utilisateur');
        utilisateurComponentsPage = new UtilisateurComponentsPage();
        expect(await utilisateurComponentsPage.getTitle()).to.eq('Utilisateurs');
    });

    it('should load create Utilisateur page', async () => {
        await utilisateurComponentsPage.clickOnCreateButton();
        utilisateurUpdatePage = new UtilisateurUpdatePage();
        expect(await utilisateurUpdatePage.getPageTitle()).to.eq('Create or edit a Utilisateur');
        await utilisateurUpdatePage.cancel();
    });

    it('should create and save Utilisateurs', async () => {
        const nbButtonsBeforeCreate = await utilisateurComponentsPage.countDeleteButtons();

        await utilisateurComponentsPage.clickOnCreateButton();
        await promise.all([
            utilisateurUpdatePage.setLoginInput('login'),
            utilisateurUpdatePage.setPasswordInput('password'),
            utilisateurUpdatePage.setDateCreationInput('01/01/2001' + protractor.Key.TAB + '02:30AM'),
            utilisateurUpdatePage.structureSelectLastOption(),
            utilisateurUpdatePage.personneSelectLastOption(),
            utilisateurUpdatePage.roleSelectLastOption()
        ]);
        expect(await utilisateurUpdatePage.getLoginInput()).to.eq('login');
        expect(await utilisateurUpdatePage.getPasswordInput()).to.eq('password');
        const selectedStatut = utilisateurUpdatePage.getStatutInput();
        if (await selectedStatut.isSelected()) {
            await utilisateurUpdatePage.getStatutInput().click();
            expect(await utilisateurUpdatePage.getStatutInput().isSelected()).to.be.false;
        } else {
            await utilisateurUpdatePage.getStatutInput().click();
            expect(await utilisateurUpdatePage.getStatutInput().isSelected()).to.be.true;
        }
        expect(await utilisateurUpdatePage.getDateCreationInput()).to.contain('2001-01-01T02:30');
        await utilisateurUpdatePage.save();
        expect(await utilisateurUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await utilisateurComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last Utilisateur', async () => {
        const nbButtonsBeforeDelete = await utilisateurComponentsPage.countDeleteButtons();
        await utilisateurComponentsPage.clickOnLastDeleteButton();

        utilisateurDeleteDialog = new UtilisateurDeleteDialog();
        expect(await utilisateurDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Utilisateur?');
        await utilisateurDeleteDialog.clickOnConfirmButton();

        expect(await utilisateurComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
