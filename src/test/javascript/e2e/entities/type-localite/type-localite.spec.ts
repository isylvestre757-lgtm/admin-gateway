/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { TypeLocaliteComponentsPage, TypeLocaliteDeleteDialog, TypeLocaliteUpdatePage } from './type-localite.page-object';

const expect = chai.expect;

describe('TypeLocalite e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let typeLocaliteUpdatePage: TypeLocaliteUpdatePage;
    let typeLocaliteComponentsPage: TypeLocaliteComponentsPage;
    let typeLocaliteDeleteDialog: TypeLocaliteDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load TypeLocalites', async () => {
        await navBarPage.goToEntity('type-localite');
        typeLocaliteComponentsPage = new TypeLocaliteComponentsPage();
        await browser.wait(ec.visibilityOf(typeLocaliteComponentsPage.title), 5000);
        expect(await typeLocaliteComponentsPage.getTitle()).to.eq('Type Localites');
    });

    it('should load create TypeLocalite page', async () => {
        await typeLocaliteComponentsPage.clickOnCreateButton();
        typeLocaliteUpdatePage = new TypeLocaliteUpdatePage();
        expect(await typeLocaliteUpdatePage.getPageTitle()).to.eq('Create or edit a Type Localite');
        await typeLocaliteUpdatePage.cancel();
    });

    it('should create and save TypeLocalites', async () => {
        const nbButtonsBeforeCreate = await typeLocaliteComponentsPage.countDeleteButtons();

        await typeLocaliteComponentsPage.clickOnCreateButton();
        await promise.all([
            typeLocaliteUpdatePage.setCodeInput('code'),
            typeLocaliteUpdatePage.setLibelleInput('libelle'),
            typeLocaliteUpdatePage.setInsertDateInput('2000-12-31'),
            typeLocaliteUpdatePage.setUpdateDateInput('2000-12-31'),
            typeLocaliteUpdatePage.setInsertUserIdInput('5'),
            typeLocaliteUpdatePage.setUpdateUserIdInput('5'),
            typeLocaliteUpdatePage.setVersionInput('5'),
            typeLocaliteUpdatePage.setOrdreInput('5')
        ]);
        expect(await typeLocaliteUpdatePage.getCodeInput()).to.eq('code');
        expect(await typeLocaliteUpdatePage.getLibelleInput()).to.eq('libelle');
        expect(await typeLocaliteUpdatePage.getInsertDateInput()).to.eq('2000-12-31');
        expect(await typeLocaliteUpdatePage.getUpdateDateInput()).to.eq('2000-12-31');
        expect(await typeLocaliteUpdatePage.getInsertUserIdInput()).to.eq('5');
        expect(await typeLocaliteUpdatePage.getUpdateUserIdInput()).to.eq('5');
        expect(await typeLocaliteUpdatePage.getVersionInput()).to.eq('5');
        expect(await typeLocaliteUpdatePage.getOrdreInput()).to.eq('5');
        const selectedEstParDefaut = typeLocaliteUpdatePage.getEstParDefautInput();
        if (await selectedEstParDefaut.isSelected()) {
            await typeLocaliteUpdatePage.getEstParDefautInput().click();
            expect(await typeLocaliteUpdatePage.getEstParDefautInput().isSelected()).to.be.false;
        } else {
            await typeLocaliteUpdatePage.getEstParDefautInput().click();
            expect(await typeLocaliteUpdatePage.getEstParDefautInput().isSelected()).to.be.true;
        }
        await typeLocaliteUpdatePage.save();
        expect(await typeLocaliteUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await typeLocaliteComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last TypeLocalite', async () => {
        const nbButtonsBeforeDelete = await typeLocaliteComponentsPage.countDeleteButtons();
        await typeLocaliteComponentsPage.clickOnLastDeleteButton();

        typeLocaliteDeleteDialog = new TypeLocaliteDeleteDialog();
        expect(await typeLocaliteDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Type Localite?');
        await typeLocaliteDeleteDialog.clickOnConfirmButton();

        expect(await typeLocaliteComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
