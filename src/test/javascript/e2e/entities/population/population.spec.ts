/* tslint:disable no-unused-expression */
import { browser, ExpectedConditions as ec, promise } from 'protractor';
import { NavBarPage, SignInPage } from '../../page-objects/jhi-page-objects';

import { PopulationComponentsPage, PopulationDeleteDialog, PopulationUpdatePage } from './population.page-object';

const expect = chai.expect;

describe('Population e2e test', () => {
    let navBarPage: NavBarPage;
    let signInPage: SignInPage;
    let populationUpdatePage: PopulationUpdatePage;
    let populationComponentsPage: PopulationComponentsPage;
    let populationDeleteDialog: PopulationDeleteDialog;

    before(async () => {
        await browser.get('/');
        navBarPage = new NavBarPage();
        signInPage = await navBarPage.getSignInPage();
        await signInPage.autoSignInUsing('admin', 'admin');
        await browser.wait(ec.visibilityOf(navBarPage.entityMenu), 5000);
    });

    it('should load Populations', async () => {
        await navBarPage.goToEntity('population');
        populationComponentsPage = new PopulationComponentsPage();
        await browser.wait(ec.visibilityOf(populationComponentsPage.title), 5000);
        expect(await populationComponentsPage.getTitle()).to.eq('Populations');
    });

    it('should load create Population page', async () => {
        await populationComponentsPage.clickOnCreateButton();
        populationUpdatePage = new PopulationUpdatePage();
        expect(await populationUpdatePage.getPageTitle()).to.eq('Create or edit a Population');
        await populationUpdatePage.cancel();
    });

    it('should create and save Populations', async () => {
        const nbButtonsBeforeCreate = await populationComponentsPage.countDeleteButtons();

        await populationComponentsPage.clickOnCreateButton();
        await promise.all([
            populationUpdatePage.setDateInsertInput('2000-12-31'),
            populationUpdatePage.setDateUpdateInput('2000-12-31'),
            populationUpdatePage.setUserInsertInput('5'),
            populationUpdatePage.setUserUpdateInput('5'),
            populationUpdatePage.setVersionInput('5'),
            populationUpdatePage.setNbHommeInput('5'),
            populationUpdatePage.setNbFemmeInput('5'),
            populationUpdatePage.setNbTotalInput('5'),
            populationUpdatePage.setPopulCibleInput('5'),
            populationUpdatePage.setAnneeRecensementInput('5'),
            populationUpdatePage.localiteSelectLastOption(),
            populationUpdatePage.zoneGeographiqueSelectLastOption()
        ]);
        expect(await populationUpdatePage.getDateInsertInput()).to.eq('2000-12-31');
        expect(await populationUpdatePage.getDateUpdateInput()).to.eq('2000-12-31');
        expect(await populationUpdatePage.getUserInsertInput()).to.eq('5');
        expect(await populationUpdatePage.getUserUpdateInput()).to.eq('5');
        expect(await populationUpdatePage.getVersionInput()).to.eq('5');
        expect(await populationUpdatePage.getNbHommeInput()).to.eq('5');
        expect(await populationUpdatePage.getNbFemmeInput()).to.eq('5');
        expect(await populationUpdatePage.getNbTotalInput()).to.eq('5');
        expect(await populationUpdatePage.getPopulCibleInput()).to.eq('5');
        expect(await populationUpdatePage.getAnneeRecensementInput()).to.eq('5');
        await populationUpdatePage.save();
        expect(await populationUpdatePage.getSaveButton().isPresent()).to.be.false;

        expect(await populationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeCreate + 1);
    });

    it('should delete last Population', async () => {
        const nbButtonsBeforeDelete = await populationComponentsPage.countDeleteButtons();
        await populationComponentsPage.clickOnLastDeleteButton();

        populationDeleteDialog = new PopulationDeleteDialog();
        expect(await populationDeleteDialog.getDialogTitle()).to.eq('Are you sure you want to delete this Population?');
        await populationDeleteDialog.clickOnConfirmButton();

        expect(await populationComponentsPage.countDeleteButtons()).to.eq(nbButtonsBeforeDelete - 1);
    });

    after(async () => {
        await navBarPage.autoSignOut();
    });
});
