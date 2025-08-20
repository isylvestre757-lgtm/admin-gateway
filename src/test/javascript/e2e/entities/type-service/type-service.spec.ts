/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { TypeServiceComponentsPage, TypeServiceDeleteDialog, TypeServiceUpdatePage } from './type-service.page-object';

const expect = chai.expect;

describe('TypeService e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let typeServiceUpdatePage: TypeServiceUpdatePage;
    let typeServiceComponentsPage: TypeServiceComponentsPage;
    let typeServiceDeleteDialog: TypeServiceDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load TypeServices', async () => {
        await navBarPage.goToEntity('type-service');
        typeServiceComponentsPage = new TypeServiceComponentsPage();
        await browser.wait(ec.visibilityOf(typeServiceComponentsPage.title), 5000);
        expect(await typeServiceComponentsPage.getTitle()).to.eq('Type Services');
    });

    it('should load create TypeService page', async () => {
        await typeServiceComponentsPage.clickOnCreateButton();
        typeServiceUpdatePage = new TypeServiceUpdatePage();
        expect(await typeServiceUpdatePage.getPageTitle()).to.eq('Create or edit a Type Service');
        await typeServiceUpdatePage.cancel();
    });

    it('should create and save TypeServices', async () => {
        const nbButtonsBeforeCreate = await typeServiceComponentsPage.countDeleteButtons();

        await typeServiceComponentsPage.clickOnCreateButton();
        await promise.all([
            typeServiceUpdatePage.setCodeInput('code'),
            typeServiceUpdatePage.setLibelleInput('libelle'),
            typeServiceUpdatePage.categorieSelectLastOption()
        ]);
        expect(await typeServiceUpdatePage.getCodeInput()).to.eq('code');
        expect(await typeServiceUpdatePage.getLibelleInput()).to.eq('libelle');
        await typeServiceUpdatePage.save();
        expect(await typeServiceUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await typeServiceComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last TypeService', async () => {
        const nbButtonsBeforeDelete = await typeServiceComponentsPage.countDeleteButtons();
        await typeServiceComponentsPage.clickOnLastDeleteButton();

        typeServiceDeleteDialog = new TypeServiceDeleteDialog();
        expect(await typeServiceDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Type Service?');
        await typeServiceDeleteDialog.clickOnConfirmButton();

        expect(await typeServiceComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
