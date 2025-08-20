import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SERVER_API_ADMIN_URL, CATEGORIE_PRESTATAIRE, CATEGORIE_ASSUREUR, CATEGORIE_REGIME } from 'app/app.constants';
import { AuthServerProvider } from 'app/core';
import { IStructure } from 'app/shared/model/structure.model';
import { createRequestOption } from 'app/shared';
import { IUserTab } from 'app/shared/model/userTab.model';
import * as moment from 'moment';

type EntityResponseType = HttpResponse<IStructure>;
type EntityArrayResponseType = HttpResponse<IStructure[]>;

type EntityResponseUserType = HttpResponse<IUserTab>;
type EntityArrayResponseUserType = HttpResponse<IUserTab[]>;

@Injectable({ providedIn: 'root' })
export class DashbordService {
    public resourceUrlStructureCategorie = SERVER_API_ADMIN_URL + 'api/structures/categorie';
    public resourceUrlStructureTypeStructureCategorie = SERVER_API_ADMIN_URL + 'api/structures/categorie/typeStructure';
    public resourceUrlPersonneSearch = SERVER_API_ADMIN_URL + 'api/personnes/mot-cles';
    public resourceUrlUsersTab = SERVER_API_ADMIN_URL + 'api/affectations/userTab';
    public resourceUrlCategorieTab = SERVER_API_ADMIN_URL + 'api/affectations/categorie';
    public resourceUrltotalUsersJamaisConnecte = SERVER_API_ADMIN_URL + 'api/affectations/totalUsersJamaisConnecte';
    public resourceUrltotalUsersRecementConnecte = SERVER_API_ADMIN_URL + 'api/affectations/totalUsersRecementConnecte';
    public resourceUrltotalUsersDesactive = SERVER_API_ADMIN_URL + 'api/affectations/totalUsersDesactive';
    public resourceUrltotalUsersJamaisConnecteByCategorie = SERVER_API_ADMIN_URL + 'api/affectations/totalUsersJamaisConnecteByCategorie';
    public resourceUrltotalUsersDesactiveByCategorie = SERVER_API_ADMIN_URL + 'api/affectations/totalUsersDesactiveByCategorie';
    public resourceUrltotalUserRecementConnecteByCategorie =
        SERVER_API_ADMIN_URL + 'api/affectations/totalUsersRecementConnecteByCategorie';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    queryStructureCategorie(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IStructure[]>(this.resourceUrlStructureCategorie, {
            params: options,
            headers: this.header,
            observe: 'response'
        });
    }

    queryStructureTypeStructureCategorie(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IStructure[]>(this.resourceUrlStructureTypeStructureCategorie, {
            params: options,
            headers: this.header,
            observe: 'response'
        });
    }

    queryUsersByMotcles(motCles: string, req?: any): Observable<EntityArrayResponseUserType> {
        const options = createRequestOption(req);
        let p = new HttpParams().set('motcle', motCles).set('page', options.toString());

        return this.http.get<IUserTab[]>(this.resourceUrlUsersTab, { headers: this.header, params: p, observe: 'response' });
    }

    queryPrestataireByMotcles(motCles: string, req?: any): Observable<EntityArrayResponseUserType> {
        const options = createRequestOption(req);
        let p = new HttpParams()
            .set('motcle', motCles)
            .set('codeCategorie', CATEGORIE_PRESTATAIRE)
            .set('page', options.toString());

        return this.http.get<IUserTab[]>(this.resourceUrlCategorieTab, { headers: this.header, params: p, observe: 'response' });
    }
    queryAssureurByMotcles(motCles: string, req?: any): Observable<EntityArrayResponseUserType> {
        const options = createRequestOption(req);
        let p = new HttpParams()
            .set('motcle', motCles)
            .set('codeCategorie', CATEGORIE_ASSUREUR)
            .set('page', options.toString());

        return this.http.get<IUserTab[]>(this.resourceUrlCategorieTab, { headers: this.header, params: p, observe: 'response' });
    }

    queryRegimeByMotcles(motCles: string, req?: any): Observable<EntityArrayResponseUserType> {
        const options = createRequestOption(req);
        let p = new HttpParams()
            .set('motcle', motCles)
            .set('codeCategorie', CATEGORIE_REGIME)
            .set('page', options.toString());

        return this.http.get<IUserTab[]>(this.resourceUrlCategorieTab, { headers: this.header, params: p, observe: 'response' });
    }

    getTotalUsersRecementConnecte(): Observable<any> {
        return this.http.get(this.resourceUrltotalUsersRecementConnecte, { headers: this.header, observe: 'response' });
    }

    getTotalUsersJamaisConnecte(): Observable<any> {
        return this.http.get(this.resourceUrltotalUsersJamaisConnecte, { headers: this.header, observe: 'response' });
    }
    getTotalUsersDesactive(): Observable<any> {
        return this.http.get(this.resourceUrltotalUsersDesactive, { headers: this.header, observe: 'response' });
    }
    getTotalUsersJamaisConnecteByCategorie(codeCategorie: string): Observable<any> {
        let p = new HttpParams().set('codeCategorie', codeCategorie);
        return this.http.get(this.resourceUrltotalUsersJamaisConnecteByCategorie, { headers: this.header, params: p, observe: 'response' });
    }
    getTotalUsersRecementConnecteByCategorie(codeCategorie: string): Observable<any> {
        let p = new HttpParams().set('codeCategorie', codeCategorie);
        return this.http.get(this.resourceUrltotalUserRecementConnecteByCategorie, {
            headers: this.header,
            params: p,
            observe: 'response'
        });
    }
    getTotalUsersDesactiveByCategorie(codeCategorie: string): Observable<any> {
        let p = new HttpParams().set('codeCategorie', codeCategorie);
        return this.http.get(this.resourceUrltotalUsersDesactiveByCategorie, { headers: this.header, params: p, observe: 'response' });
    }

    protected convertDateFromServer(res: EntityResponseUserType): EntityResponseUserType {
        if (res.body) {
            res.body.last_connexion = res.body.last_connexion != null ? moment(res.body.last_connexion) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseUserType): EntityArrayResponseUserType {
        if (res.body) {
            res.body.forEach((personne: IUserTab) => {
                personne.last_connexion = personne.last_connexion != null ? moment(personne.last_connexion) : null;
            });
        }
        return res;
    }
}
