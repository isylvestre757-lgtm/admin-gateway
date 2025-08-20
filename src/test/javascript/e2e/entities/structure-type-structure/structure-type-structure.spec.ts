/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import {
    StructureTypeStructureComponentsPage,
    StructureTypeStructureDeleteDialog,
    StructureTypeStructureUpdatePage
} from './structure-type-structure.page-object';

const expect = chai.expect;

describe('StructureTypeStructure e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let structureTypeStructureUpdatePage: StructureTypeStructureUpdatePage;
    let structureTypeStructureComponentsPage: StructureTypeStructureComponentsPage;
    let structureTypeStructureDeleteDialog: StructureTypeStructureDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load StructureTypeStructures', async () => {
        await navBarPage.goToEntity('structure-type-structure');
        structureTypeStructureComponentsPage = new StructureTypeStructureComponentsPage();
        await browser.wait(ec.visibilityOf(structureTypeStructureComponentsPage.title), 5000);
        expect(await structureTypeStructureComponentsPage.getTitle()).to.eq('Structure Type Structures');
    });

    it('should load create StructureTypeStructure page', async () => {
        await structureTypeStructureComponentsPage.clickOnCreateButton();
        structureTypeStructureUpdatePage = new StructureTypeStructureUpdatePage();
        expect(await structureTypeStructureUpdatePage.getPageTitle()).to.eq('Create or edit a Structure Type Structure');
        await structureTypeStructureUpdatePage.cancel();
    });

    it('should create and save StructureTypeStructures', async () => {
        const nbButtonsBeforeCreate = await structureTypeStructureComponentsPage.countDeleteButtons();

        await structureTypeStructureComponentsPage.clickOnCreateButton();
        await promise.all([
            structureTypeStructureUpdatePage.setCodeStructureInput('codeStructure'),
            structureTypeStructureUpdatePage.setCodeTypeStructureInput('codeTypeStructure')
        ]);
        expect(await structureTypeStructureUpdatePage.getCodeStructureInput()).to.eq('codeStructure');
        expect(await structureTypeStructureUpdatePage.getCodeTypeStructureInput()).to.eq('codeTypeStructure');
        await structureTypeStructureUpdatePage.save();
        expect(await structureTypeStructureUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await structureTypeStructureComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last StructureTypeStructure', async () => {
        const nbButtonsBeforeDelete = await structureTypeStructureComponentsPage.countDeleteButtons();
        await structureTypeStructureComponentsPage.clickOnLastDeleteButton();

        structureTypeStructureDeleteDialog = new StructureTypeStructureDeleteDialog();
        expect(await structureTypeStructureDeleteDialog.getDialogTitle()).to.eq(
            'Are you sure you want to delete this Structure Type Structure?'
        );
        await structureTypeStructureDeleteDialog.clickOnConfirmButton();

        expect(await structureTypeStructureComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
