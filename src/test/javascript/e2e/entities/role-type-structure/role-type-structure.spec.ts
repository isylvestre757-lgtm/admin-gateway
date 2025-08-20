/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import {
    RoleTypeStructureComponentsPage,
    RoleTypeStructureDeleteDialog,
    RoleTypeStructureUpdatePage
} from './role-type-structure.page-object';

const expect = chai.expect;

describe('RoleTypeStructure e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let roleTypeStructureUpdatePage: RoleTypeStructureUpdatePage;
    let roleTypeStructureComponentsPage: RoleTypeStructureComponentsPage;
    let roleTypeStructureDeleteDialog: RoleTypeStructureDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load RoleTypeStructures', async () => {
        await navBarPage.goToEntity('role-type-structure');
        roleTypeStructureComponentsPage = new RoleTypeStructureComponentsPage();
        await browser.wait(ec.visibilityOf(roleTypeStructureComponentsPage.title), 5000);
        expect(await roleTypeStructureComponentsPage.getTitle()).to.eq('Role Type Structures');
    });

    it('should load create RoleTypeStructure page', async () => {
        await roleTypeStructureComponentsPage.clickOnCreateButton();
        roleTypeStructureUpdatePage = new RoleTypeStructureUpdatePage();
        expect(await roleTypeStructureUpdatePage.getPageTitle()).to.eq('Create or edit a Role Type Structure');
        await roleTypeStructureUpdatePage.cancel();
    });

    it('should create and save RoleTypeStructures', async () => {
        const nbButtonsBeforeCreate = await roleTypeStructureComponentsPage.countDeleteButtons();

        await roleTypeStructureComponentsPage.clickOnCreateButton();
        await promise.all([
            roleTypeStructureUpdatePage.roleSelectLastOption(),
            roleTypeStructureUpdatePage.typeStructureSelectLastOption()
        ]);
        await roleTypeStructureUpdatePage.save();
        expect(await roleTypeStructureUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await roleTypeStructureComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last RoleTypeStructure', async () => {
        const nbButtonsBeforeDelete = await roleTypeStructureComponentsPage.countDeleteButtons();
        await roleTypeStructureComponentsPage.clickOnLastDeleteButton();

        roleTypeStructureDeleteDialog = new RoleTypeStructureDeleteDialog();
        expect(await roleTypeStructureDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Role Type Structure?');
        await roleTypeStructureDeleteDialog.clickOnConfirmButton();

        expect(await roleTypeStructureComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
