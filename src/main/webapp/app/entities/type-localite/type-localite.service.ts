import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ITypeLocalite } from 'app/shared/model/type-localite.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<ITypeLocalite>;
type EntityArrayResponseType = HttpResponse<ITypeLocalite[]>;

@Injectable({ providedIn: 'root' })
export class TypeLocaliteService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/type-localites';
    public resourceUrl2 = SERVER_API_ADMIN_URL + 'api/types-localites';
    // public resourceUrl3 = SERVER_API_ADMIN_URL + 'api/types-localites/ASC';
    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(typeLocalite: ITypeLocalite): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(typeLocalite);
        return this.http
            .post<ITypeLocalite>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(typeLocalite: ITypeLocalite): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(typeLocalite);
        return this.http
            .put<ITypeLocalite>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<ITypeLocalite>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<ITypeLocalite[]>(this.resourceUrl2, { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    // queryASC(req?: any): Observable<EntityArrayResponseType> {
    //     const options = createRequestOption(req);
    //     return this.http
    //         .get<ITypeLocalite[]>(this.resourceUrl3, { params: options, headers: this.header, observe: 'response' })
    //         .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    // }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    protected convertDateFromClient(typeLocalite: ITypeLocalite): ITypeLocalite {
        const copy: ITypeLocalite = Object.assign({}, typeLocalite, {
            insertDate:
                typeLocalite.insertDate != null && typeLocalite.insertDate.isValid() ? typeLocalite.insertDate.format(DATE_FORMAT) : null,
            updateDate:
                typeLocalite.updateDate != null && typeLocalite.updateDate.isValid() ? typeLocalite.updateDate.format(DATE_FORMAT) : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.insertDate = res.body.insertDate != null ? moment(res.body.insertDate) : null;
            res.body.updateDate = res.body.updateDate != null ? moment(res.body.updateDate) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((typeLocalite: ITypeLocalite) => {
                typeLocalite.insertDate = typeLocalite.insertDate != null ? moment(typeLocalite.insertDate) : null;
                typeLocalite.updateDate = typeLocalite.updateDate != null ? moment(typeLocalite.updateDate) : null;
            });
        }
        return res;
    }
}
