import { Component, OnInit } from '@angular/core';
import { ITEMS_PER_PAGE } from 'app/shared';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';
import { PrestataireService } from 'app/entities/prestataire';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { IStructure } from 'app/shared/model/structure.model';
import { IGestionnaire } from 'app/shared/model/gestionnaire.model';
import { StructureService } from 'app/entities/structure';
import { GestionnaireService } from 'app/entities/gestionnaire';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { TypeStructureService } from 'app/entities/type-structure';
import { IPersonne, Personne } from 'app/shared/model/personne.model';
import { PersonneService } from 'app/entities/personne';
import { IUser, UserService } from 'app/core';
import { AffectationService } from 'app/entities/affectation';
import { DashbordService } from './dashbord.service';
import { CATEGORIE_ASSUREUR, CATEGORIE_PRESTATAIRE, CATEGORIE_REGIME } from 'app/app.constants';
import { NgbModalRef, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DashbordUtilisateursComponent } from './dashbord-utilisateurs.component';
import { DashbordPrestatairesComponent } from './dashbord-prestataires.component';
import { DashbordAssureursComponent } from './dashbord-assureurs.component';
import { IUserTab } from 'app/shared/model/userTab.model';
import { DashbordRegimesComponent } from './dashbord-regimes.component';

@Component({
    selector: 'jhi-dashbord',
    templateUrl: './dashbord.component.html',
    styleUrls: ['dashbord.scss']
})
export class DashbordComponent implements OnInit {
    pageUsers: IUser[];
    pagePersonnes: IPersonne[];
    pagePrestataires: IPrestataire[];
    pageStructures: IStructure[];
    pageGestionnaire: ITypeStructure[];

    totatlAssureurs: any;
    totalPrestataires: any;
    totalRegimes: any;
    totalPersonnes: any;
    motcle;

    userDesactive;
    userJamaisConnecte;
    userRecementConnecte;
    prestataireDesactive;
    prestataireJamaisConnecte;
    prestataireRecementConnecte;
    assureurDesactive;
    assureurJamaisConnecte;
    assureurRecementConnecte;
    regimeDesactive;
    regimeJamaisConnecte;
    regimeRecementConnecte;

    modalRef: NgbModalRef;
    constructor(
        protected jhiAlertService: JhiAlertService,
        protected dashbordService: DashbordService,
        protected affectationService: AffectationService,
        public modalService: NgbModal
    ) {}

    ngOnInit() {
        this.motcle = '';
        this.findPersonnes();
        this.findAssureur();
        this.findPrestataires();
        this.findUsersDesactive();
        this.findUsersJamaisConnecte();
        this.findUsersRecementConnecte();
        this.findPrestataireUserDesactive();
        this.findPrestataireRecementConnecte();
        this.findPrestataireJamaisConnecte();
        this.findAssureurJamaisConnecte();
        this.findAssureurUserDesactive();
        this.findAssureurRecementConnecte();
        this.findRegime();
        this.findRegimeJamaisConnecte();
        this.findRegimeRecementConnecte();
        this.findRegimeUserDesactive();
    }
    findPersonnes() {
        this.affectationService.query().subscribe(
            (res: HttpResponse<IPersonne[]>) => {
                res.body, res.headers;
                this.totalPersonnes = res.body.length;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    findAssureur() {
        // this.dashbordService.queryStructureCategorie({ libelleCategorie: CATEGORIE_ASSUREUR }).subscribe(
        //     (res: HttpResponse<IStructure[]>) => {
        //         res.body, res.headers;
        //         this.totatlAssureurs = res.body.length;
        //     },
        //     (res: HttpErrorResponse) => this.onError(res.message)
        // );
        this.dashbordService.queryAssureurByMotcles(this.motcle).subscribe(
            (res: HttpResponse<IUserTab[]>) => {
                res.body, res.headers;
                this.totatlAssureurs = res.body.length;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }
    findPrestataires() {
        // this.dashbordService.queryStructureCategorie({ libelleCategorie: CATEGORIE_PRESTATAIRE }).subscribe(
        //     (res: HttpResponse<IStructure[]>) => {
        //         res.body, res.headers;
        //         this.totalPrestataires = res.body.length;
        //     },
        //     (res: HttpErrorResponse) => this.onError(res.message)
        // );
        this.dashbordService.queryPrestataireByMotcles(this.motcle).subscribe(
            (res: HttpResponse<IUserTab[]>) => {
                res.body, res.headers;
                this.totalPrestataires = res.body.length;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    findRegime() {
        this.dashbordService.queryRegimeByMotcles(this.motcle).subscribe(
            (res: HttpResponse<IUserTab[]>) => {
                res.body, res.headers;
                this.totalRegimes = res.body.length;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    findUsersJamaisConnecte() {
        this.dashbordService.getTotalUsersJamaisConnecte().subscribe(res => {
            this.userJamaisConnecte = res.body;
        });
    }

    findUsersRecementConnecte() {
        this.dashbordService.getTotalUsersRecementConnecte().subscribe(res => {
            this.userRecementConnecte = res.body;
        });
    }

    findUsersDesactive() {
        this.dashbordService.getTotalUsersDesactive().subscribe(res => {
            this.userDesactive = res.body;
            // console.log("jamais connecte **** "+res.body)
        });
    }

    findPrestataireUserDesactive() {
        this.dashbordService.getTotalUsersDesactiveByCategorie(CATEGORIE_PRESTATAIRE).subscribe(res => {
            this.prestataireDesactive = res.body;
        });
    }

    findPrestataireJamaisConnecte() {
        this.dashbordService.getTotalUsersJamaisConnecteByCategorie(CATEGORIE_PRESTATAIRE).subscribe(res => {
            this.prestataireJamaisConnecte = res.body;
        });
    }

    findPrestataireRecementConnecte() {
        this.dashbordService.getTotalUsersRecementConnecteByCategorie(CATEGORIE_PRESTATAIRE).subscribe(res => {
            this.prestataireRecementConnecte = res.body;
        });
    }

    findAssureurJamaisConnecte() {
        this.dashbordService.getTotalUsersJamaisConnecteByCategorie(CATEGORIE_ASSUREUR).subscribe(res => {
            this.assureurJamaisConnecte = res.body;
        });
    }

    findAssureurRecementConnecte() {
        this.dashbordService.getTotalUsersRecementConnecteByCategorie(CATEGORIE_ASSUREUR).subscribe(res => {
            this.assureurRecementConnecte = res.body;
        });
    }

    findAssureurUserDesactive() {
        this.dashbordService.getTotalUsersDesactiveByCategorie(CATEGORIE_ASSUREUR).subscribe(res => {
            this.assureurDesactive = res.body;
        });
    }

    findRegimeJamaisConnecte() {
        this.dashbordService.getTotalUsersJamaisConnecteByCategorie(CATEGORIE_REGIME).subscribe(res => {
            this.regimeJamaisConnecte = res.body;
        });
    }

    findRegimeRecementConnecte() {
        this.dashbordService.getTotalUsersRecementConnecteByCategorie(CATEGORIE_REGIME).subscribe(res => {
            this.regimeRecementConnecte = res.body;
        });
    }

    findRegimeUserDesactive() {
        this.dashbordService.getTotalUsersDesactiveByCategorie(CATEGORIE_REGIME).subscribe(res => {
            this.regimeDesactive = res.body;
        });
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    openUsers(): NgbModalRef {
        return (this.modalRef = this.modalService.open(DashbordUtilisateursComponent, { size: 'lg', backdrop: 'static' }));
    }

    openPrestataires(): NgbModalRef {
        return (this.modalRef = this.modalService.open(DashbordPrestatairesComponent, { size: 'lg', backdrop: 'static' }));
    }

    openAssureurs(): NgbModalRef {
        return (this.modalRef = this.modalService.open(DashbordAssureursComponent, { size: 'lg', backdrop: 'static' }));
    }

    openRegimes(): NgbModalRef {
        return (this.modalRef = this.modalService.open(DashbordRegimesComponent, { size: 'lg', backdrop: 'static' }));
    }
}
