/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { TarifComponentsPage, TarifDeleteDialog, TarifUpdatePage } from './tarif.page-object';

const expect = chai.expect;

describe('Tarif e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let tarifUpdatePage: TarifUpdatePage;
    let tarifComponentsPage: TarifComponentsPage;
    let tarifDeleteDialog: TarifDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Tarifs', async () => {
        await navBarPage.goToEntity('tarif');
        tarifComponentsPage = new TarifComponentsPage();
        await browser.wait(ec.visibilityOf(tarifComponentsPage.title), 5000);
        expect(await tarifComponentsPage.getTitle()).to.eq('Tarifs');
    });

    it('should load create Tarif page', async () => {
        await tarifComponentsPage.clickOnCreateButton();
        tarifUpdatePage = new TarifUpdatePage();
        expect(await tarifUpdatePage.getPageTitle()).to.eq('Create or edit a Tarif');
        await tarifUpdatePage.cancel();
    });

    it('should create and save Tarifs', async () => {
        const nbButtonsBeforeCreate = await tarifComponentsPage.countDeleteButtons();

        await tarifComponentsPage.clickOnCreateButton();
        await promise.all([
            tarifUpdatePage.setTarifMinInput('5'),
            tarifUpdatePage.setTarifMaxInput('5'),
            tarifUpdatePage.prestataireSelectLastOption(),
            tarifUpdatePage.typePrestataireSelectLastOption(),
            tarifUpdatePage.tarifSelectLastOption()
        ]);
        expect(await tarifUpdatePage.getTarifMinInput()).to.eq('5');
        expect(await tarifUpdatePage.getTarifMaxInput()).to.eq('5');
        const selectedEstFixe = tarifUpdatePage.getEstFixeInput();
        if (await selectedEstFixe.isSelected()) {
            await tarifUpdatePage.getEstFixeInput().click();
            expect(await tarifUpdatePage.getEstFixeInput().isSelected()).to.be.false;
        } else {
            await tarifUpdatePage.getEstFixeInput().click();
            expect(await tarifUpdatePage.getEstFixeInput().isSelected()).to.be.true;
        }
        const selectedEstUnitaire = tarifUpdatePage.getEstUnitaireInput();
        if (await selectedEstUnitaire.isSelected()) {
            await tarifUpdatePage.getEstUnitaireInput().click();
            expect(await tarifUpdatePage.getEstUnitaireInput().isSelected()).to.be.false;
        } else {
            await tarifUpdatePage.getEstUnitaireInput().click();
            expect(await tarifUpdatePage.getEstUnitaireInput().isSelected()).to.be.true;
        }
        await tarifUpdatePage.save();
        expect(await tarifUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await tarifComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last Tarif', async () => {
        const nbButtonsBeforeDelete = await tarifComponentsPage.countDeleteButtons();
        await tarifComponentsPage.clickOnLastDeleteButton();

        tarifDeleteDialog = new TarifDeleteDialog();
        expect(await tarifDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Tarif?');
        await tarifDeleteDialog.clickOnConfirmButton();

        expect(await tarifComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
