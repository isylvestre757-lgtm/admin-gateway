import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_ADMIN_URL, SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ISpecialitePrestataire } from 'app/shared/model/admin/specialite-prestataire.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';

type EntityResponseType = HttpResponse<ISpecialitePrestataire>;
type EntityArrayResponseType = HttpResponse<ISpecialitePrestataire[]>;

@Injectable({ providedIn: 'root' })
export class SpecialitePrestataireService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/specialite-prestataires';
    private header: HttpHeaders;
    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(specialitePrestataire: ISpecialitePrestataire): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(specialitePrestataire);
        return this.http
            .post<ISpecialitePrestataire>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(specialitePrestataire: ISpecialitePrestataire): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(specialitePrestataire);
        return this.http
            .put<ISpecialitePrestataire>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<ISpecialitePrestataire>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<ISpecialitePrestataire[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    protected convertDateFromClient(specialitePrestataire: ISpecialitePrestataire): ISpecialitePrestataire {
        const copy: ISpecialitePrestataire = Object.assign({}, specialitePrestataire, {
            dateCreation:
                specialitePrestataire.dateCreation != null && specialitePrestataire.dateCreation.isValid()
                    ? specialitePrestataire.dateCreation.toJSON()
                    : null,
            dateLastUpdate:
                specialitePrestataire.dateLastUpdate != null && specialitePrestataire.dateLastUpdate.isValid()
                    ? specialitePrestataire.dateLastUpdate.toJSON()
                    : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.dateCreation = res.body.dateCreation != null ? moment(res.body.dateCreation) : null;
            res.body.dateLastUpdate = res.body.dateLastUpdate != null ? moment(res.body.dateLastUpdate) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((specialitePrestataire: ISpecialitePrestataire) => {
                specialitePrestataire.dateCreation =
                    specialitePrestataire.dateCreation != null ? moment(specialitePrestataire.dateCreation) : null;
                specialitePrestataire.dateLastUpdate =
                    specialitePrestataire.dateLastUpdate != null ? moment(specialitePrestataire.dateLastUpdate) : null;
            });
        }
        return res;
    }
}
