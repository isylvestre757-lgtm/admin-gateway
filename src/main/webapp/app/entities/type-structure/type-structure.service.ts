import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<ITypeStructure>;
type EntityArrayResponseType = HttpResponse<ITypeStructure[]>;

@Injectable({ providedIn: 'root' })
export class TypeStructureService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/type-structures';
    public resourceUrlPage = SERVER_API_ADMIN_URL + 'api/type-structures/page';
    public resourceUrlTypeStructureRole = SERVER_API_ADMIN_URL + 'api/type-structures/role';
    public resourceUrlTypeStructure = SERVER_API_ADMIN_URL + 'api/type-structures/list';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(typeStructure: ITypeStructure): Observable<EntityResponseType> {
        return this.http.post<ITypeStructure>(this.resourceUrl, typeStructure, { headers: this.header, observe: 'response' });
    }

    update(typeStructure: ITypeStructure): Observable<EntityResponseType> {
        return this.http.put<ITypeStructure>(this.resourceUrl, typeStructure, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ITypeStructure>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITypeStructure[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    queryTypeStructureRole(req?: any): Observable<EntityResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITypeStructure>(this.resourceUrlTypeStructureRole, {
            params: options,
            headers: this.header,
            observe: 'response'
        });
    }

    queryTypeStructuresAGerer(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITypeStructure[]>(this.resourceUrlTypeStructure, {
            params: options,
            headers: this.header,
            observe: 'response'
        });
    }

    findByCategorie(id: number): Observable<EntityArrayResponseType> {
        return this.http.get<ITypeStructure[]>(`${this.resourceUrl}/catego?categorieId=${id}`, {
            headers: this.header,
            observe: 'response'
        });
    }
}
