import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ILocalite } from 'app/shared/model/localite.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<ILocalite>;
type EntityArrayResponseType = HttpResponse<ILocalite[]>;

@Injectable({ providedIn: 'root' })
export class LocaliteService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/localites';
    private header: HttpHeaders;
    constructor(protected http: HttpClient, protected authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(localite: ILocalite): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(localite);
        return this.http
            .post<ILocalite>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(localite: ILocalite): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(localite);
        return this.http
            .put<ILocalite>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<ILocalite>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<ILocalite[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    protected convertDateFromClient(localite: ILocalite): ILocalite {
        const copy: ILocalite = Object.assign({}, localite, {
            insertDate: localite.insertDate != null && localite.insertDate.isValid() ? localite.insertDate.format(DATE_FORMAT) : null,
            updateDate: localite.updateDate != null && localite.updateDate.isValid() ? localite.updateDate.format(DATE_FORMAT) : null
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
            res.body.forEach((localite: ILocalite) => {
                localite.insertDate = localite.insertDate != null ? moment(localite.insertDate) : null;
                localite.updateDate = localite.updateDate != null ? moment(localite.updateDate) : null;
            });
        }
        return res;
    }

    findLocalitesByType(code: string): Observable<EntityArrayResponseType> {
        return this.http.get<ILocalite[]>(`${this.resourceUrl + '/type'}?codeTypeLocalite=${code}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    findLocalitesByRattachement(localiteRattachementId: number): Observable<EntityArrayResponseType> {
        return this.http.get<ILocalite[]>(`${this.resourceUrl + '/rattachement'}/${localiteRattachementId}`, {
            headers: this.header,
            observe: 'response'
        });
    }
}
