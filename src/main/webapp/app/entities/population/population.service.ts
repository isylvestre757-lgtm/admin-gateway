import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IPopulation } from 'app/shared/model/population.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<IPopulation>;
type EntityArrayResponseType = HttpResponse<IPopulation[]>;

@Injectable({ providedIn: 'root' })
export class PopulationService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/populations';
    private header: HttpHeaders;
    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(population: IPopulation): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(population);
        return this.http
            .post<IPopulation>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(population: IPopulation): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(population);
        return this.http
            .put<IPopulation>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IPopulation>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    findByLocalite(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IPopulation>(`${this.resourceUrl}/localite?idLocalite=${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IPopulation[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    protected convertDateFromClient(population: IPopulation): IPopulation {
        const copy: IPopulation = Object.assign({}, population, {
            dateInsert: population.dateInsert != null && population.dateInsert.isValid() ? population.dateInsert.format(DATE_FORMAT) : null,
            dateUpdate: population.dateUpdate != null && population.dateUpdate.isValid() ? population.dateUpdate.format(DATE_FORMAT) : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.dateInsert = res.body.dateInsert != null ? moment(res.body.dateInsert) : null;
            res.body.dateUpdate = res.body.dateUpdate != null ? moment(res.body.dateUpdate) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((population: IPopulation) => {
                population.dateInsert = population.dateInsert != null ? moment(population.dateInsert) : null;
                population.dateUpdate = population.dateUpdate != null ? moment(population.dateUpdate) : null;
            });
        }
        return res;
    }
}
