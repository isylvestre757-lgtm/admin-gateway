import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_ADMIN_URL, SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ISpecialite } from 'app/shared/model/admin/specialite.model';
import { AuthServerProvider } from 'app/core';
import { ISpecialitePrestataire } from 'app/shared/model/admin/specialite-prestataire.model';

type EntityResponseType = HttpResponse<ISpecialite>;
type EntityArrayResponseType = HttpResponse<ISpecialite[]>;
type EntityResponseType1 = HttpResponse<ISpecialitePrestataire>;
type EntityArrayResponseType1 = HttpResponse<ISpecialitePrestataire[]>;

@Injectable({ providedIn: 'root' })
export class SpecialiteService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/specialites';
    public resourceUrlRecherche = SERVER_API_ADMIN_URL + 'api/specialites/recherche';
    public resourceUrlSpecialitePrestataire = SERVER_API_ADMIN_URL + 'api/specialites/prestataire';
    public resourceUrlSpecialitePrestataireActif = SERVER_API_ADMIN_URL + 'api/specialites/prestataire/actif';

    private header: HttpHeaders;
    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(specialite: ISpecialite): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(specialite);
        return this.http
            .post<ISpecialite>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(specialite: ISpecialite): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(specialite);
        return this.http
            .put<ISpecialite>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<ISpecialite>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<ISpecialite[]>(`${this.resourceUrlRecherche}`, { headers: this.header, params: options, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    querySpecialitePrestataire(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<ISpecialite[]>(`${this.resourceUrlSpecialitePrestataire}`, { headers: this.header, params: options, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    querySpecialitePrestataireActif(): Observable<EntityArrayResponseType> {
        return this.http.get<ISpecialite[]>(`${this.resourceUrlSpecialitePrestataireActif}`, { headers: this.header, observe: 'response' });
    }

    delete(userId: number, id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${userId}/${id}`, { headers: this.header, observe: 'response' });
    }

    updateSpecialitePrestataire(
        userId: number,
        specialiteId: number,
        prestataireId: number,
        isChecked: Boolean
    ): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrlSpecialitePrestataire}/${userId}/${specialiteId}/${prestataireId}/${isChecked}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    /* updateSpecialitePrestataire(userId: number, specialiteId: number, prestataireId: number, isChecked: Boolean): Observable<EntityResponseType1> {
        //const copy = this.convertDateFromClient(specialite);
        return this.http
            .put<ISpecialitePrestataire>(`${this.resourceUrlSpecialitePrestataire}/${userId}/${specialiteId}/${prestataireId}/${isChecked}`, { headers: this.header , observe: 'response' })
            //.pipe(map((res: EntityResponseType1) => this.convertDateFromServer(res)))
            ;
    } */

    protected convertDateFromClient(specialite: ISpecialite): ISpecialite {
        const copy: ISpecialite = Object.assign({}, specialite, {
            dateCreation: specialite.dateCreation != null && specialite.dateCreation.isValid() ? specialite.dateCreation.toJSON() : null,
            dateLastUpdate:
                specialite.dateLastUpdate != null && specialite.dateLastUpdate.isValid() ? specialite.dateLastUpdate.toJSON() : null,
            dateDelete: specialite.dateDelete != null && specialite.dateDelete.isValid() ? specialite.dateDelete.toJSON() : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.dateCreation = res.body.dateCreation != null ? moment(res.body.dateCreation) : null;
            res.body.dateLastUpdate = res.body.dateLastUpdate != null ? moment(res.body.dateLastUpdate) : null;
            res.body.dateDelete = res.body.dateDelete != null ? moment(res.body.dateDelete) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((specialite: ISpecialite) => {
                specialite.dateCreation = specialite.dateCreation != null ? moment(specialite.dateCreation) : null;
                specialite.dateLastUpdate = specialite.dateLastUpdate != null ? moment(specialite.dateLastUpdate) : null;
                specialite.dateDelete = specialite.dateDelete != null ? moment(specialite.dateDelete) : null;
            });
        }
        return res;
    }
}
