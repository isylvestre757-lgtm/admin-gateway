import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IParametrageStructure } from 'app/shared/model/parametrage-structure.model';
import { AuthServerProvider } from 'app/core';
import { IStructure } from 'app/shared/model/structure.model';

type EntityResponseType = HttpResponse<IParametrageStructure>;
type EntityArrayResponseType = HttpResponse<IParametrageStructure[]>;

@Injectable({ providedIn: 'root' })
export class ParametrageStructureService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/parametrage-structures';
    public resourceUrlStructure = SERVER_API_ADMIN_URL + 'api/structures';
    public resourceIdStructure = SERVER_API_ADMIN_URL + 'api/structure/user';
    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(parametrageStructure: IParametrageStructure): Observable<EntityResponseType> {
        return this.http.post<IParametrageStructure>(this.resourceUrl, parametrageStructure, { headers: this.header, observe: 'response' });
    }

    update(parametrageStructure: IParametrageStructure): Observable<EntityResponseType> {
        return this.http.put<IParametrageStructure>(this.resourceUrl, parametrageStructure, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IParametrageStructure>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IParametrageStructure[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    queryStructure(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IStructure[]>(this.resourceUrlStructure, { params: options, headers: this.header, observe: 'response' });
    }
}
