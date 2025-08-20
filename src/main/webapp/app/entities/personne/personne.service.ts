import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';
import { UserDTO } from 'app/shared/model/userDTO.model';
import { SERVER_API_ADMIN_URL, SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IPersonne } from 'app/shared/model/personne.model';
import { LocalStorageService, SessionStorageService } from 'ngx-webstorage';
import { IUser, AuthServerProvider } from 'app/core';
import { IRole } from 'app/shared/model/role.model';
import { IAffectation } from 'app/shared/model/affectation.model';
import { IUserInfos } from 'app/shared/dto/userInfos';
import { IPointFacturation } from 'app/shared/model/point-facturation.model';

type EntityResponseType = HttpResponse<IPersonne>;
type EntityArrayResponseType = HttpResponse<IPersonne[]>;
type EntityArrayResponseTypeUserInfos = HttpResponse<IUserInfos[]>;
type EntityArrayResponseTypePointFacturation = HttpResponse<IPointFacturation[]>;

@Injectable({ providedIn: 'root' })
export class PersonneService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/personnes';
    public resourceUrlAddUser = SERVER_API_ADMIN_URL + 'api/personnes/user';
    public resourceUrlCountUser = SERVER_API_ADMIN_URL + 'api/affectations/users';
    public resourceUrlComptesUser = SERVER_API_ADMIN_URL + 'api/affectations/users-list';
    public resourceUrlRolesTypeStructure = SERVER_API_ADMIN_URL + 'api/roles/typeStructure';
    public resourceUrlDeleteUser = SERVER_API_ADMIN_URL + 'api/personnes/deleteUser';
    public resourceUrlUpdateUser = SERVER_API_ADMIN_URL + 'api/personnes/updateUser';
    public resourceUrlByMotcles = SERVER_API_ADMIN_URL + 'api/personnes/mot-cles';
    public resourceUrlAffectationComptesUser = SERVER_API_ADMIN_URL + 'api/affectations/comptes-list';
    public resourceUrlChangePassword = SERVER_API_URL + 'api/account/reset-password-user';
    public resourceUrlByKeyWords = SERVER_API_ADMIN_URL + 'api/personnes/key-words';
    public resourceUrlBySearchKeyWords = SERVER_API_ADMIN_URL + 'api/personnes/search-key-words';
    public resourceUrlPointFacturationStructure = SERVER_API_ADMIN_URL + 'api/point-facturations/structure';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(personne: IPersonne): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(personne);
        return this.http
            .post<IPersonne>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(personne: IPersonne): Observable<EntityResponseType> {
        /* const headers = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json'); */

        const copy = this.convertDateFromClient(personne);
        return this.http
            .put<IPersonne>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IPersonne>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    queryByMotcles(motCles: string, req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        let p = new HttpParams().set('motCles', motCles).set('page', options.toString());

        return this.http.get<IPersonne[]>(this.resourceUrlByMotcles, { headers: this.header, params: p, observe: 'response' });
    }

    queryByKeyWords(keyWords: string, req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        //    let p = new HttpParams().set('keyWords', mokeyWords).set('page', options.toString());

        return this.http.get<IPersonne[]>(`${this.resourceUrlByKeyWords}?keyWords=${keyWords}`, {
            headers: this.header,
            params: options,
            observe: 'response'
        });
    }

    queryBySearchKeyWords(keyWords: string, req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        //    let p = new HttpParams().set('keyWords', mokeyWords).set('page', options.toString());

        return this.http.get<IPersonne[]>(`${this.resourceUrlBySearchKeyWords}?keyWords=${keyWords}`, {
            headers: this.header,
            params: options,
            observe: 'response'
        });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IPersonne[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    deleteUser(login: string): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrlDeleteUser}/${login}`, { headers: this.header, observe: 'response' });
    }

    addUser(user: UserDTO): Observable<EntityResponseType> {
        return this.http.post<UserDTO>(this.resourceUrlAddUser, user, { headers: this.header, observe: 'response' });
    }

    updateUser(user: UserDTO): Observable<EntityResponseType> {
        return this.http.put<UserDTO>(this.resourceUrlUpdateUser, user, { headers: this.header, observe: 'response' });
    }

    changePassword(mail: string, newPassword: string): Observable<any> {
        return this.http.post(`${this.resourceUrlChangePassword}?mail=${mail}&newPassword=${newPassword}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    getNbreUserByPersonne(personneId: number): Observable<HttpResponse<number>> {
        return this.http.get<number>(`${this.resourceUrlCountUser}?personneId=${personneId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    getListCompteAffectationsByPersonne(personneId: number): Observable<EntityArrayResponseType> {
        return this.http.get<IUser[]>(`${this.resourceUrlComptesUser}?personneId=${personneId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    getListAffectationsByPersonne(personneId: number): Observable<EntityArrayResponseTypeUserInfos> {
        return this.http.get<IUserInfos[]>(`${this.resourceUrlAffectationComptesUser}?personneId=${personneId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryRoles(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IRole[]>(this.resourceUrlRolesTypeStructure, { params: options, headers: this.header, observe: 'response' });
    }

    protected convertDateFromClient(personne: IPersonne): IPersonne {
        const copy: IPersonne = Object.assign({}, personne, {
            dateNaissance:
                personne.dateNaissance != null && personne.dateNaissance.isValid() ? personne.dateNaissance.format(DATE_FORMAT) : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.dateNaissance = res.body.dateNaissance != null ? moment(res.body.dateNaissance) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((personne: IPersonne) => {
                personne.dateNaissance = personne.dateNaissance != null ? moment(personne.dateNaissance) : null;
            });
        }
        return res;
    }

    getPointFacturation(structureId: number): Observable<EntityArrayResponseTypePointFacturation> {
        return this.http.get<IPointFacturation[]>(`${this.resourceUrlPointFacturationStructure}?structureId=${structureId}`, {
            headers: this.header,
            observe: 'response'
        });
    }
}
