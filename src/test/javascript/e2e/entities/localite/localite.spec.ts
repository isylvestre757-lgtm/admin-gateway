/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { LocaliteComponentsPage, LocaliteDeleteDialog, LocaliteUpdatePage } from './localite.page-object';

const expect = chai.expect;

describe('Localite e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let localiteUpdatePage: LocaliteUpdatePage;
    let localiteComponentsPage: LocaliteComponentsPage;
    let localiteDeleteDialog: LocaliteDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Localites', async () => {
        await navBarPage.goToEntity('localite');
        localiteComponentsPage = new LocaliteComponentsPage();
        await browser.wait(ec.visibilityOf(localiteComponentsPage.title), 5000);
        expect(await localiteComponentsPage.getTitle()).to.eq('Localites');
    });

    it('should load create Localite page', async () => {
        await localiteComponentsPage.clickOnCreateButton();
        localiteUpdatePage = new LocaliteUpdatePage();
        expect(await localiteUpdatePage.getPageTitle()).to.eq('Create or edit a Localite');
        await localiteUpdatePage.cancel();
    });

    it('should create and save Localites', async () => {
        const nbButtonsBeforeCreate = await localiteComponentsPage.countDeleteButtons();

        await localiteComponentsPage.clickOnCreateButton();
        await promise.all([
            localiteUpdatePage.setCodeInput('code'),
            localiteUpdatePage.setLibelleInput('libelle'),
            localiteUpdatePage.setNiveauInput('5'),
            localiteUpdatePage.setInsertDateInput('2000-12-31'),
            localiteUpdatePage.setUpdateDateInput('2000-12-31'),
            localiteUpdatePage.setInsertUserIdInput('5'),
            localiteUpdatePage.setUpdateUserIdInput('5'),
            localiteUpdatePage.setVersionInput('5'),
            localiteUpdatePage.setOrdreInput('5'),
            localiteUpdatePage.localiteRattachementSelectLastOption(),
            localiteUpdatePage.paysSelectLastOption(),
            localiteUpdatePage.typeSelectLastOption()
        ]);
        expect(await localiteUpdatePage.getCodeInput()).to.eq('code');
        expect(await localiteUpdatePage.getLibelleInput()).to.eq('libelle');
        expect(await localiteUpdatePage.getNiveauInput()).to.eq('5');
        expect(await localiteUpdatePage.getInsertDateInput()).to.eq('2000-12-31');
        expect(await localiteUpdatePage.getUpdateDateInput()).to.eq('2000-12-31');
        expect(await localiteUpdatePage.getInsertUserIdInput()).to.eq('5');
        expect(await localiteUpdatePage.getUpdateUserIdInput()).to.eq('5');
        expect(await localiteUpdatePage.getVersionInput()).to.eq('5');
        expect(await localiteUpdatePage.getOrdreInput()).to.eq('5');
        const selectedEstParDefaut = localiteUpdatePage.getEstParDefautInput();
        if (await selectedEstParDefaut.isSelected()) {
            await localiteUpdatePage.getEstParDefautInput().click();
            expect(await localiteUpdatePage.getEstParDefautInput().isSelected()).to.be.false;
        } else {
            await localiteUpdatePage.getEstParDefautInput().click();
            expect(await localiteUpdatePage.getEstParDefautInput().isSelected()).to.be.true;
        }
        await localiteUpdatePage.save();
        expect(await localiteUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await localiteComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last Localite', async () => {
        const nbButtonsBeforeDelete = await localiteComponentsPage.countDeleteButtons();
        await localiteComponentsPage.clickOnLastDeleteButton();

        localiteDeleteDialog = new LocaliteDeleteDialog();
        expect(await localiteDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Localite?');
        await localiteDeleteDialog.clickOnConfirmButton();

        expect(await localiteComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
