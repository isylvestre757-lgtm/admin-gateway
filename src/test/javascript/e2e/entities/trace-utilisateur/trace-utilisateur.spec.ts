/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { TraceUtilisateurComponentsPage, TraceUtilisateurDeleteDialog, TraceUtilisateurUpdatePage } from './trace-utilisateur.page-object';

const expect = chai.expect;

describe('TraceUtilisateur e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let traceUtilisateurUpdatePage: TraceUtilisateurUpdatePage;
    let traceUtilisateurComponentsPage: TraceUtilisateurComponentsPage;
    let traceUtilisateurDeleteDialog: TraceUtilisateurDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load TraceUtilisateurs', async () => {
        await navBarPage.goToEntity('trace-utilisateur');
        traceUtilisateurComponentsPage = new TraceUtilisateurComponentsPage();
        await browser.wait(ec.visibilityOf(traceUtilisateurComponentsPage.title), 5000);
        expect(await traceUtilisateurComponentsPage.getTitle()).to.eq('Trace Utilisateurs');
    });

    it('should load create TraceUtilisateur page', async () => {
        await traceUtilisateurComponentsPage.clickOnCreateButton();
        traceUtilisateurUpdatePage = new TraceUtilisateurUpdatePage();
        expect(await traceUtilisateurUpdatePage.getPageTitle()).to.eq('Create or edit a Trace Utilisateur');
        await traceUtilisateurUpdatePage.cancel();
    });

    it('should create and save TraceUtilisateurs', async () => {
        const nbButtonsBeforeCreate = await traceUtilisateurComponentsPage.countDeleteButtons();

        await traceUtilisateurComponentsPage.clickOnCreateButton();
        await promise.all([
            traceUtilisateurUpdatePage.setUserIdInput('5'),
            traceUtilisateurUpdatePage.setPersonneIdInput('5'),
            traceUtilisateurUpdatePage.setStructureIdInput('5'),
            traceUtilisateurUpdatePage.setRoleIdInput('5'),
            traceUtilisateurUpdatePage.setActionInput('action'),
            traceUtilisateurUpdatePage.setTableNameInput('tableName'),
            traceUtilisateurUpdatePage.setUserInsertInput('5'),
            traceUtilisateurUpdatePage.setDateInsertInput('2000-12-31'),
            traceUtilisateurUpdatePage.setDateLastUpdateInput('2000-12-31')
        ]);
        expect(await traceUtilisateurUpdatePage.getUserIdInput()).to.eq('5');
        expect(await traceUtilisateurUpdatePage.getPersonneIdInput()).to.eq('5');
        expect(await traceUtilisateurUpdatePage.getStructureIdInput()).to.eq('5');
        expect(await traceUtilisateurUpdatePage.getRoleIdInput()).to.eq('5');
        expect(await traceUtilisateurUpdatePage.getActionInput()).to.eq('action');
        expect(await traceUtilisateurUpdatePage.getTableNameInput()).to.eq('tableName');
        expect(await traceUtilisateurUpdatePage.getUserInsertInput()).to.eq('5');
        expect(await traceUtilisateurUpdatePage.getDateInsertInput()).to.eq('2000-12-31');
        expect(await traceUtilisateurUpdatePage.getDateLastUpdateInput()).to.eq('2000-12-31');
        await traceUtilisateurUpdatePage.save();
        expect(await traceUtilisateurUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await traceUtilisateurComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last TraceUtilisateur', async () => {
        const nbButtonsBeforeDelete = await traceUtilisateurComponentsPage.countDeleteButtons();
        await traceUtilisateurComponentsPage.clickOnLastDeleteButton();

        traceUtilisateurDeleteDialog = new TraceUtilisateurDeleteDialog();
        expect(await traceUtilisateurDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Trace Utilisateur?');
        await traceUtilisateurDeleteDialog.clickOnConfirmButton();

        expect(await traceUtilisateurComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
