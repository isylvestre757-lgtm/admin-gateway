import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { AdmingatewayAppliModule } from './appli/appli.module';
import { AdmingatewayFonctionnaliteModule } from './fonctionnalite/fonctionnalite.module';
import { AdmingatewayModuleModule } from './module/module.module';
import { AdmingatewayActionModule } from './action/action.module';
import { AdmingatewayRoleModule } from './role/role.module';
import { AdmingatewayPermissionModule } from './permission/permission.module';
import { AdmingatewayStructureModule } from './structure/structure.module';
import { AdmingatewayTypeStructureModule } from './type-structure/type-structure.module';
import { AdmingatewayPersonneModule } from './personne/personne.module';
import { AdmingatewayModePaiementModule } from './mode-paiement/mode-paiement.module';
import { AdmingatewayPartenaireCtmModule } from './partenaire-ctm/partenaire-ctm.module';
import { AdmingatewayCategorieModule } from './categorie/categorie.module';
import { AdmingatewayTypeBeneficiaireModule } from './type-beneficiaire/type-beneficiaire.module';
import { AdmingatewayMedicamentModule } from './medicament/medicament.module';
import { AdmingatewayNomenclatureModule } from './nomenclature/nomenclature.module';
import { AdmingatewayPrestataireModule } from './prestataire/prestataire.module';
import { from } from 'rxjs';
import { AdmingatewayPrestationModule } from './prestation/prestation.module';
import { AdmingatewayServiceOffertModule } from './service-offert/service-offert.module';
import { AdmingatewayTypeServiceModule } from './type-service/type-service.module';
import { AdmingatewayTypeAssureModule } from './type-assure/type-assure.module';
import { AdmingatewayTraceUtilisateurModule } from './trace-utilisateur/trace-utilisateur.module';
import { AdmingatewayServiceoffertMedicamentModule } from './serviceoffert-medicament/serviceoffert-medicament.module';
import { AdmingatewayProduitModule } from './produit/produit.module';
import { AdmingatewayCategorieProduitModule } from './categorie-produit/categorie-produit.module';
import { AdmingatewayPrestationProduitModule } from './prestation-produit/prestation-produit.module';
import { AdmingatewayClasseModule } from './classe/classe.module';
import { AdmingatewayCompteModule } from './compte/compte.module';
import { AdmingatewayCompteSchemaModule } from './compte-schema/compte-schema.module';
import { AdmingatewayNatureOperationModule } from './nature-operation/nature-operation.module';
import { AdmingatewaySchemaComptableModule } from './schema-comptable/schema-comptable.module';
import { AdmingatewayTypeCompteModule } from './type-compte/type-compte.module';
import { AdmingatewayTypePlanComptableModule } from './type-plan-comptable/type-plan-comptable.module';
import { AdmingatewayTypeMoyenPaiementModule } from './type-moyen-paiement/type-moyen-paiement.module';
import { AdmingatewayTableTypeValeurModule } from './table-type-valeur/table-type-valeur.module';
import { AdmingatewayTableValeurModule } from './table-valeur/table-valeur.module';
import { AdmingatewayParametrageStructureModule } from './parametrage-structure/parametrage-structure.module';
import { AdmingatewayLocaliteModule } from './localite/localite.module';
import { AdmingatewayTypePieceModule } from './type-piece/type-piece.module';
import { AdmingatewayTypeCaisseModule } from './type-caisse/type-caisse.module';
import { AdmingatewayTypeBilletageModule } from './type-billetage/type-billetage.module';
import { AdmingatewayTypeArreteCaisseModule } from './type-arrete-caisse/type-arrete-caisse.module';
import { AdmingatewayBilletageModule } from './billetage/billetage.module';
import { AdmingatewayEtablissementBancaireModule } from './etablissement-bancaire/etablissement-bancaire.module';
import { AdmingatewayTypePrestataireModule } from './type-prestataire/type-prestataire.module';
import { AdmingatewayPointFacturationModule } from './point-facturation/point-facturation.module';
import { AdmingatewayCategorieOperationModule } from './categorie-operation/categorie-operation.module';
import { AdmingatewayCategorieDepenseModule } from './categorie-depense/categorie-depense.module';
import { AdmingatewayTarifModule } from './tarif/tarif.module';
import { AdmingatewayPyramideSanitaireModule } from './pyramide-sanitaire/pyramide-sanitaire.module';
import { AdminSpecialiteModule } from './admin/specialite/specialite.module';
import { AdminSpecialitePrestataireModule } from './admin/specialite-prestataire/specialite-prestataire.module';
import { AdmingatewayUnitePrestationModule } from './unite-prestation/unite-prestation.module';
import { AdmingatewayCategorieTBModule } from './categorie-tb/categorie-tb.module';
/* jhipster-needle-add-entity-module-import - JHipster will add entity modules imports here */

@NgModule({
    // prettier-ignore
    imports: [
        AdmingatewayAppliModule,
        AdmingatewayFonctionnaliteModule,
        AdmingatewayModuleModule,
        AdmingatewayActionModule,
        AdmingatewayRoleModule,
        AdmingatewayPermissionModule,
        AdmingatewayStructureModule,
        AdmingatewayTypeStructureModule,
        AdmingatewayPersonneModule,
        AdmingatewayModePaiementModule,
        AdmingatewayPartenaireCtmModule,
        AdmingatewayCategorieModule,
        AdmingatewayTypeBeneficiaireModule,
        AdmingatewayMedicamentModule,
        AdmingatewayNomenclatureModule,
        AdmingatewayPrestataireModule,
        AdmingatewayPrestationModule,
        AdmingatewayServiceOffertModule,
        AdmingatewayUnitePrestationModule,
        AdmingatewayTypeServiceModule,
        AdmingatewayTypeAssureModule,
        AdmingatewayTraceUtilisateurModule,
        AdmingatewayServiceoffertMedicamentModule,
        AdmingatewayProduitModule,
        AdmingatewayPyramideSanitaireModule,
        AdmingatewayCategorieProduitModule,
        AdmingatewayCategorieTBModule,
        AdmingatewayPrestationProduitModule,
        AdmingatewayClasseModule,
        AdmingatewayCompteModule,
        AdmingatewayCompteSchemaModule,
        AdmingatewayNatureOperationModule,
        AdmingatewaySchemaComptableModule,
        AdmingatewayTypeCompteModule,
        AdmingatewayTypePlanComptableModule,
        AdmingatewayTypeMoyenPaiementModule,
        AdmingatewayTableTypeValeurModule,
        AdmingatewayTableValeurModule,
        AdmingatewayParametrageStructureModule,
        AdmingatewayLocaliteModule,
        AdmingatewayTypePieceModule,
        AdmingatewayTypeCaisseModule,
        AdmingatewayTypeBilletageModule,
        AdmingatewayTypeArreteCaisseModule,
        AdmingatewayBilletageModule,
        AdmingatewayEtablissementBancaireModule,
        AdmingatewayTypePrestataireModule,
        AdmingatewayPrestataireModule,
        AdmingatewayPointFacturationModule,
        AdmingatewayCategorieOperationModule,
        AdmingatewayCategorieDepenseModule,
        AdmingatewayTarifModule,
        AdminSpecialiteModule,
        AdminSpecialitePrestataireModule,


        /* jhipster-needle-add-entity-module - JHipster will add entity modules here */
    ],
    declarations: [],
    entryComponents: [],
    providers: [],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayEntityModule {}
