import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { JhiAlertService } from 'ng-jhipster';
import { IStructure } from 'app/shared/model/structure.model';
import { StructureService } from './structure.service';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { TypeStructureService } from 'app/entities/type-structure';
import { ICategorie } from 'app/shared/model/categorie.model';
import { CategorieService } from 'app/entities/categorie';
import { ILocalite } from 'app/shared/model/localite.model';
import { LocaliteService } from '../localite';
import { IStructureTypeStructure, StructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { StructureTypeStructureService } from '../structure-type-structure/structure-type-structure.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';

import { TypeLocaliteService } from '../type-localite';
import { ITypeLocalite } from 'app/shared/model/type-localite.model';
import { IPyramideSanitaire, PyramideSanitaire } from 'app/shared/model/pyramide-sanitaire.model';
import { PyramideSanitaireService } from '../pyramide-sanitaire/pyramide-sanitaire.service';
import { filter } from 'rxjs/internal/operators/filter';
import { map } from 'rxjs/internal/operators/map';
import { District } from 'app/shared/model/district.model';

@Component({
    selector: 'jhi-structure-update',
    styleUrls: ['./structure-update.scss'],
    templateUrl: './structure-update.component.html'
})
export class StructureUpdateComponent implements OnInit {
    structure: IStructure;
    isSaving: boolean;
    v_categorie: number;

    typeStructureId: number;
    champInterventionId: number;
    categories: ICategorie[];
    categoriesAGerer: ICategorie[];
    typestructuresCategorie: ITypeStructure[];
    typestructures: ITypeStructure[];
    typestructure_obj: ITypeStructure;
    structureTypeStructure: IStructureTypeStructure;
    typeStructuresAGerer: ITypeStructure[];

    allItemsSelected = false;
    predicate: any;
    reverse: any;

    regions: ILocalite[];

    departement: ILocalite;
    departements: ILocalite[];
    localitesDept: ILocalite[];

    communes: ILocalite[];
    localitesCommune: ILocalite[];

    champInterventions: ITypeLocalite[];

    private CODE_REGION = 'RG';
    private CODE_DEPARTEMENT = 'DP';
    private CODE_COMMUNE = 'CM';

    page: number;
    pageSize: number;

    masterSelected: boolean;
    checklistTypeStructures: any[];
    checkedListTypeStructures: any[];
    unCheckedListTypeStructures: any[];

    bStructureAGerer: boolean;

    pyramideSanitaires: IPyramideSanitaire[];
    pyramideSanitaire: IPyramideSanitaire;

    constructor(
        protected pyramideSanitaireService: PyramideSanitaireService,
        protected jhiAlertService: JhiAlertService,
        protected structureService: StructureService,
        protected typeStructureService: TypeStructureService,
        protected categorieService: CategorieService,
        protected localiteService: LocaliteService,
        protected typeLocaliteService: TypeLocaliteService,
        private stateStorageService: StateStorageService,
        protected activatedRoute: ActivatedRoute,
        protected structureTypeStructureService: StructureTypeStructureService,
        private router: Router
    ) {}

    loadDistrict(structure: IStructure) {
        this.pyramideSanitaireService
            .queryAllDistrict()
            .pipe(
                filter((mayBeOk: HttpResponse<IPyramideSanitaire[]>) => mayBeOk.ok),
                map((response: HttpResponse<IPyramideSanitaire[]>) => response.body)
            )
            .subscribe(
                (res: IPyramideSanitaire[]) => {
                    this.pyramideSanitaires = res.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                    if (this.structure.type.code === 'DISTRICT' && this.structure.district !== null) {
                        for (const ps of this.pyramideSanitaires) {
                            if (ps.id === structure.district.pyramideSanitaireId) {
                                this.pyramideSanitaire = ps;
                                break;
                            }
                        }
                    }
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    ngOnInit() {
        // this.pyramideSanitaire = new PyramideSanitaire();
        this.bStructureAGerer = false;
        this.isSaving = false;
        this.page = 1;
        this.pageSize = 5;
        this.masterSelected = false;
        this.checkedListTypeStructures = [];
        this.unCheckedListTypeStructures = [];

        this.activatedRoute.data.subscribe(({ structure }) => {
            this.structure = structure;
            this.loadDistrict(structure);
            this.loadTAG();
        });
        this.categorieService.queryEligible().subscribe(
            (res: HttpResponse<ICategorie[]>) => {
                this.categories = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                /* for (let i=0; i < this.categories.length; i++) {
                    if (this.categories[i].code === "ASSUREUR" || this.categories[i].code === "PRESTATAIRE" || this.categories[i].code === "ASSUREURIPM" || this.categories[i].code === "ASSUREURUDAM" || this.categories[i].code === "ASSUREURUDMS") {
                        this.categories.splice(i, 1);
                    }
                } */
                this.categoriesAGerer = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );

        this.typeLocaliteService.query().subscribe(
            (res: HttpResponse<ITypeLocalite[]>) => {
                this.champInterventions = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );

        this.getRegions();
        this.getDepartements();
        this.getCommunes();
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        this.structure.userInfos = this.stateStorageService.getUserInfos();

        if (this.structure.type.code === 'DISTRICT') {
            if (this.pyramideSanitaire === undefined || this.pyramideSanitaire === null) {
                this.jhiAlertService.error('Vous devez renseigner le district !', null, null);
                return;
            } else {
                const district: District = {
                    code: this.pyramideSanitaire.code,
                    libelle: this.pyramideSanitaire.libelle,
                    pyramideSanitaireId: this.pyramideSanitaire.id,
                    regionId: this.pyramideSanitaire.region !== null ? this.pyramideSanitaire.region.id : null,
                    departementId: this.pyramideSanitaire.departement !== null ? this.pyramideSanitaire.departement.id : null,
                    niveauId: this.pyramideSanitaire.niveau !== null ? this.pyramideSanitaire.niveau.id : null,
                    userInsert: this.structure.userInfos.id
                };
                if (this.structure.district !== null && this.structure.district !== undefined) {
                    if (this.structure.district.pyramideSanitaireId === district.pyramideSanitaireId) {
                        district.id = this.structure.district.id;
                    }
                } else {
                    this.structure.district = district;
                }
            }
        }
        // alert(this.structure.district.code);
        if (this.structure.id !== undefined) {
            // this.subscribeToSaveResponse(this.structureService.update(this.structure));
            if (this.structure.type.code === 'DISTRICT') {
                this.structure.district.userUpdate = this.structure.userInfos.id;
                this.structureService.updateDistrict(this.structure).subscribe(
                    (res: HttpResponse<IStructure>) => {
                        this.onSaveSuccessAndShow('Une structure a été modifié avec succès');
                    },
                    (res: HttpErrorResponse) => {
                        this.onSaveError();
                    }
                );
            } else {
                this.structureService.update(this.structure).subscribe(
                    (res: HttpResponse<IStructure>) => {
                        this.onSaveSuccessAndShow('Une structure a été modifié avec succès');
                    },
                    (res: HttpErrorResponse) => {
                        this.onSaveError();
                    }
                );
            }
        } else {
            if (this.structure.type.code === 'DISTRICT') {
                this.structure.district.userInsert = this.structure.userInfos.id;
                this.structureService.createDistrict(this.structure).subscribe(
                    (res: HttpResponse<IStructure>) => {
                        this.onSaveSuccessAndShow('Une nouvelle structure a été crée avec succès');
                    },
                    (res: HttpErrorResponse) => {
                        this.onSaveError();
                    }
                );
            } else {
                this.structureService.create(this.structure).subscribe(
                    (res: HttpResponse<IStructure>) => {
                        this.onSaveSuccessAndShow('Une nouvelle structure a été crée avec succès');
                    },
                    (res: HttpErrorResponse) => {
                        this.onSaveError();
                    }
                );
            }
        }
        if (this.checkedListTypeStructures !== undefined) {
            for (let typeStructure of this.checkedListTypeStructures) {
                if (!this.verifTypeStructure(typeStructure.id)) {
                    this.structureTypeStructure = new StructureTypeStructure(null, this.structure, typeStructure);
                    this.subscribeToSaveStructureTypeStructureResponse(
                        this.structureTypeStructureService.create(this.structureTypeStructure)
                    );
                }
            }
        }
        if (this.unCheckedListTypeStructures !== undefined) {
            for (let typeStructure of this.unCheckedListTypeStructures) {
                this.subscribeToSaveStructureTypeStructureResponse(
                    this.structureTypeStructureService.deleteStructureTypeStructure(this.structure.id, typeStructure.id)
                );
            }
        }
    }

    refreshState() {
        this.router.routeReuseStrategy.shouldReuseRoute = function() {
            return false;
        };

        const currentUrl = this.router.url + '?';
        this.router.navigateByUrl(currentUrl).then(() => {
            this.router.navigated = false;
            this.router.navigate([this.router.url]);
        });
    }

    // Création Structure
    protected subscribeToSaveResponse(result: Observable<HttpResponse<IStructure>>) {
        result.subscribe((res: HttpResponse<IStructure>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }

    // Création StructureTypeStructure
    protected subscribeToSaveStructureTypeStructureResponse(result: Observable<HttpResponse<IStructureTypeStructure>>) {
        result.subscribe(
            (res: HttpResponse<IStructureTypeStructure>) => this.onSaveSuccess(),
            (res: HttpErrorResponse) => this.onSaveError()
        );
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    protected onSaveSuccessAndShow(successMessage: string) {
        this.isSaving = false;
        this.previousState();
        this.onMessageSuccess(successMessage);
    }

    protected onMessageSuccess(succesMessage: string) {
        this.jhiAlertService.success(succesMessage, null, null);
    }

    trackCategorieById(index: number, item: ICategorie) {
        return item.id;
    }

    trackTypeStructureById(index: number, item: ITypeStructure) {
        return item.id;
    }

    loadTypestructuresCategorie(id: number) {
        this.typestructuresCategorie = [];
        this.typestructuresCategorie = this.typestructures.filter(typestructure => typestructure.categorie.id === id);
    }

    getTypestructuresCategorie(id: number) {
        // console.log("/*/"+id);
        this.typestructuresCategorie = [];
        if (id == 2) {
            this.bStructureAGerer = true;
            // this.loadTAG();
            this.typeStructureService.findByCategorie(id).subscribe(
                (res: HttpResponse<ITypeStructure[]>) => {
                    this.typestructuresCategorie = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                    this.structure.type = null;
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        } else {
            this.bStructureAGerer = false;
            this.typeStructureService.findByCategorie(id).subscribe(
                (res: HttpResponse<ITypeStructure[]>) => {
                    this.typestructuresCategorie = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                    this.structure.type = null;
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        }
    }

    getTypestructuresCategorieAGerer() {
        this.typeStructureService.queryTypeStructuresAGerer({ structureId: this.structure.id }).subscribe(
            (res: HttpResponse<ITypeStructure[]>) => {
                this.typeStructuresAGerer = res.body;
                console.log(' this.structure ' + this.structure.id);
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    verifTypeStructure(idTypeStructure) {
        if (this.typeStructuresAGerer) {
            for (const typeStructure of this.typeStructuresAGerer) {
                if (typeStructure.id === idTypeStructure) {
                    return true;
                }
            }
        }
        return false;
    }
    getRegions() {
        this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.regions = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    getDepartementsByRegion(idRegion: number) {
        this.localiteService.findLocalitesByRattachement(idRegion).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.departements = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                this.structure.departement = null;
                this.communes = [];
                this.structure.commune = null;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    getDepartements() {
        this.localiteService.findLocalitesByType(this.CODE_DEPARTEMENT).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.departements = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    getCommunes() {
        this.localiteService.findLocalitesByType(this.CODE_COMMUNE).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.communes = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    getCommunesByDepartement(idDepartement: number) {
        this.localiteService.findLocalitesByRattachement(idDepartement).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.communes = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                this.structure.commune = null;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    trackRegionById(index: number, item: ILocalite) {
        return item.id;
    }

    trackDepartementById(index: number, item: ILocalite) {
        return item.id;
    }

    trackCommuneById(index: number, item: ILocalite) {
        return item.id;
    }

    trackChampInterventionById(index: number, item: ILocalite) {
        return item.id;
    }

    checkUncheckAll() {
        for (var i = 0; i < this.checklistTypeStructures.length; i++) {
            this.checklistTypeStructures[i].isSelected = this.masterSelected;
        }
        //  this.getCheckedItemList();
    }
    isAllSelected() {
        /*this.masterSelected = this.checklistStructures.every(function(item:any) {
            return item.isSelected == true;
          })*/
        // this.getCheckedItemList();
    }

    getCheckedItemList(selectedTypeStructure) {
        if (selectedTypeStructure.isSelected) {
            selectedTypeStructure.isSelected = false;
            this.unCheckedListTypeStructures.push(selectedTypeStructure);
            this.checkedListTypeStructures = this.checkedListTypeStructures.filter(
                typestructure => typestructure.id !== selectedTypeStructure.id
            );
        } else {
            selectedTypeStructure.isSelected = true;
            this.checkedListTypeStructures.push(selectedTypeStructure);
        }
    }
    initCheckedItemList() {
        for (let typeStruct of this.checklistTypeStructures) {
            typeStruct.isSelected = false;
            for (let typeStructAGerer of this.typeStructuresAGerer) {
                if (typeStruct.id === typeStructAGerer.id) {
                    typeStruct.isSelected = true;
                    console.log('### ', typeStruct.code);
                    this.checkedListTypeStructures.push(typeStruct);
                }
            }
        }
        console.log(' 333333 ', this.checklistTypeStructures);

        //this.checkedListStructures = JSON.stringify(this.checkedListStructures);
    }

    loadTAG() {
        this.typeStructureService.query().subscribe(
            (res: HttpResponse<ITypeStructure[]>) => {
                this.typestructures = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                // this.typestructuresCategorie = [];
                this.checklistTypeStructures = res.body;

                if (this.structure.id !== undefined) {
                    this.typestructuresCategorie = this.typestructures.filter(
                        typestructure => typestructure.categorie.id === this.structure.type.categorie.id
                    );
                    this.v_categorie = this.structure.type.categorie.id;
                    this.typeStructureId = this.structure.type.id;
                    this.champInterventionId = this.structure.champIntervention.id;
                    this.departement = this.structure.departement;
                    this.loadTypestructuresCategorie(this.structure.type.categorie.id);

                    if (this.structure.type.categorie.id == 2) {
                        this.bStructureAGerer = true;
                        this.typeStructureService.queryTypeStructuresAGerer({ structureId: this.structure.id }).subscribe(
                            (res: HttpResponse<ITypeStructure[]>) => {
                                this.typeStructuresAGerer = res.body;
                                console.log(' this.structure ' + this.structure.id);
                                this.initCheckedItemList();
                            },
                            (res: HttpErrorResponse) => this.onError(res.message)
                        );
                    } else {
                        this.bStructureAGerer = false;
                    }
                }
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }
}
