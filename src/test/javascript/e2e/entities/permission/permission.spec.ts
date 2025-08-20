/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { PermissionComponentsPage, PermissionDeleteDialog, PermissionUpdatePage } from './permission.page-object';

const expect = chai.expect;

describe('Permission e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let permissionUpdatePage: PermissionUpdatePage;
    let permissionComponentsPage: PermissionComponentsPage;
    let permissionDeleteDialog: PermissionDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Permissions', async () => {
        await navBarPage.goToEntity('permission');
        permissionComponentsPage = new PermissionComponentsPage();
        expect(await permissionComponentsPage.getTitle()).to.eq('Permissions');
    });

    it('should load create Permission page', async () => {
        await permissionComponentsPage.clickOnCreateButton();
        permissionUpdatePage = new PermissionUpdatePage();
        expect(await permissionUpdatePage.getPageTitle()).to.eq('Create or edit a Permission');
        await permissionUpdatePage.cancel();
    });

    it('should create and save Permissions', async () => {
        const nbButtonsBeforeCreate = await permissionComponentsPage.countDeleteButtons();

        await permissionComponentsPage.clickOnCreateButton();
        await promise.all([permissionUpdatePage.roleSelectLastOption(), permissionUpdatePage.actionSelectLastOption()]);
        const selectedStatut = permissionUpdatePage.getStatutInput();
        if (await selectedStatut.isSelected()) {
            await permissionUpdatePage.getStatutInput().click();
            expect(await permissionUpdatePage.getStatutInput().isSelected()).to.be.false;
        } else {
            await permissionUpdatePage.getStatutInput().click();
            expect(await permissionUpdatePage.getStatutInput().isSelected()).to.be.true;
        }
        await permissionUpdatePage.save();
        expect(await permissionUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await permissionComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last Permission', async () => {
        const nbButtonsBeforeDelete = await permissionComponentsPage.countDeleteButtons();
        await permissionComponentsPage.clickOnLastDeleteButton();

        permissionDeleteDialog = new PermissionDeleteDialog();
        expect(await permissionDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Permission?');
        await permissionDeleteDialog.clickOnConfirmButton();

        expect(await permissionComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
