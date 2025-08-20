import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';
import { IUser, AuthServerProvider } from 'app/core';
import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ITraceUtilisateur } from 'app/shared/model/trace-utilisateur.model';

type EntityResponseType = HttpResponse<ITraceUtilisateur>;
type EntityArrayResponseType = HttpResponse<ITraceUtilisateur[]>;

@Injectable({ providedIn: 'root' })
export class TraceUtilisateurService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/trace-utilisateurs';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(traceUtilisateur: ITraceUtilisateur): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(traceUtilisateur);
        return this.http
            .post<ITraceUtilisateur>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(traceUtilisateur: ITraceUtilisateur): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(traceUtilisateur);
        return this.http
            .put<ITraceUtilisateur>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<ITraceUtilisateur>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<ITraceUtilisateur[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    protected convertDateFromClient(traceUtilisateur: ITraceUtilisateur): ITraceUtilisateur {
        const copy: ITraceUtilisateur = Object.assign({}, traceUtilisateur, {
            dateInsert:
                traceUtilisateur.dateInsert != null && traceUtilisateur.dateInsert.isValid()
                    ? traceUtilisateur.dateInsert.format(DATE_FORMAT)
                    : null,
            dateLastUpdate:
                traceUtilisateur.dateLastUpdate != null && traceUtilisateur.dateLastUpdate.isValid()
                    ? traceUtilisateur.dateLastUpdate.format(DATE_FORMAT)
                    : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.dateInsert = res.body.dateInsert != null ? moment(res.body.dateInsert) : null;
            res.body.dateLastUpdate = res.body.dateLastUpdate != null ? moment(res.body.dateLastUpdate) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((traceUtilisateur: ITraceUtilisateur) => {
                traceUtilisateur.dateInsert = traceUtilisateur.dateInsert != null ? moment(traceUtilisateur.dateInsert) : null;
                traceUtilisateur.dateLastUpdate = traceUtilisateur.dateLastUpdate != null ? moment(traceUtilisateur.dateLastUpdate) : null;
            });
        }
        return res;
    }
}
