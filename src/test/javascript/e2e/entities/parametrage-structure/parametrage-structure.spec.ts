/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import {
    ParametrageStructureComponentsPage,
    ParametrageStructureDeleteDialog,
    ParametrageStructureUpdatePage
} from './parametrage-structure.page-object';

const expect = chai.expect;

describe('ParametrageStructure e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let parametrageStructureUpdatePage: ParametrageStructureUpdatePage;
    let parametrageStructureComponentsPage: ParametrageStructureComponentsPage;
    let parametrageStructureDeleteDialog: ParametrageStructureDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load ParametrageStructures', async () => {
        await navBarPage.goToEntity('parametrage-structure');
        parametrageStructureComponentsPage = new ParametrageStructureComponentsPage();
        await browser.wait(ec.visibilityOf(parametrageStructureComponentsPage.title), 5000);
        expect(await parametrageStructureComponentsPage.getTitle()).to.eq('Parametrage Structures');
    });

    it('should load create ParametrageStructure page', async () => {
        await parametrageStructureComponentsPage.clickOnCreateButton();
        parametrageStructureUpdatePage = new ParametrageStructureUpdatePage();
        expect(await parametrageStructureUpdatePage.getPageTitle()).to.eq('Create or edit a Parametrage Structure');
        await parametrageStructureUpdatePage.cancel();
    });

    it('should create and save ParametrageStructures', async () => {
        const nbButtonsBeforeCreate = await parametrageStructureComponentsPage.countDeleteButtons();

        await parametrageStructureComponentsPage.clickOnCreateButton();
        await promise.all([
            parametrageStructureUpdatePage.setValeurInput('valeur'),
            parametrageStructureUpdatePage.tableValeurSelectLastOption(),
            parametrageStructureUpdatePage.structureSelectLastOption()
        ]);
        expect(await parametrageStructureUpdatePage.getValeurInput()).to.eq('valeur');
        await parametrageStructureUpdatePage.save();
        expect(await parametrageStructureUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await parametrageStructureComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last ParametrageStructure', async () => {
        const nbButtonsBeforeDelete = await parametrageStructureComponentsPage.countDeleteButtons();
        await parametrageStructureComponentsPage.clickOnLastDeleteButton();

        parametrageStructureDeleteDialog = new ParametrageStructureDeleteDialog();
        expect(await parametrageStructureDeleteDialog.getDialogTitle()).to.eq(
            'Are you sure you want to delete this Parametrage Structure?'
        );
        await parametrageStructureDeleteDialog.clickOnConfirmButton();

        expect(await parametrageStructureComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
