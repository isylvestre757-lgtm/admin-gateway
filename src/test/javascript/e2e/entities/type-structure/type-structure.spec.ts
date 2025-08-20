/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { TypeStructureComponentsPage, TypeStructureDeleteDialog, TypeStructureUpdatePage } from './type-structure.page-object';

const expect = chai.expect;

describe('TypeStructure e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let typeStructureUpdatePage: TypeStructureUpdatePage;
    let typeStructureComponentsPage: TypeStructureComponentsPage;
    let typeStructureDeleteDialog: TypeStructureDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load TypeStructures', async () => {
        await navBarPage.goToEntity('type-structure');
        typeStructureComponentsPage = new TypeStructureComponentsPage();
        await browser.wait(ec.visibilityOf(typeStructureComponentsPage.title), 5000);
        expect(await typeStructureComponentsPage.getTitle()).to.eq('Type Structures');
    });

    it('should load create TypeStructure page', async () => {
        await typeStructureComponentsPage.clickOnCreateButton();
        typeStructureUpdatePage = new TypeStructureUpdatePage();
        expect(await typeStructureUpdatePage.getPageTitle()).to.eq('Create or edit a Type Structure');
        await typeStructureUpdatePage.cancel();
    });

    it('should create and save TypeStructures', async () => {
        const nbButtonsBeforeCreate = await typeStructureComponentsPage.countDeleteButtons();

        await typeStructureComponentsPage.clickOnCreateButton();
        await promise.all([
            typeStructureUpdatePage.setCodeInput('code'),
            typeStructureUpdatePage.setLibelleInput('libelle'),
            typeStructureUpdatePage.categorieSelectLastOption()
        ]);
        expect(await typeStructureUpdatePage.getCodeInput()).to.eq('code');
        expect(await typeStructureUpdatePage.getLibelleInput()).to.eq('libelle');
        await typeStructureUpdatePage.save();
        expect(await typeStructureUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await typeStructureComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last TypeStructure', async () => {
        const nbButtonsBeforeDelete = await typeStructureComponentsPage.countDeleteButtons();
        await typeStructureComponentsPage.clickOnLastDeleteButton();

        typeStructureDeleteDialog = new TypeStructureDeleteDialog();
        expect(await typeStructureDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Type Structure?');
        await typeStructureDeleteDialog.clickOnConfirmButton();

        expect(await typeStructureComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
