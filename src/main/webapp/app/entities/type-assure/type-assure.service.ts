import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_GESTAM_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ITypeAssure } from 'app/shared/model/type-assure.model';

type EntityResponseType = HttpResponse<ITypeAssure>;
type EntityArrayResponseType = HttpResponse<ITypeAssure[]>;

@Injectable({ providedIn: 'root' })
export class TypeAssureService {
    public resourceUrl = SERVER_API_GESTAM_URL + 'api/type-assures';

    constructor(protected http: HttpClient) {}

    create(typeAssure: ITypeAssure): Observable<EntityResponseType> {
        return this.http.post<ITypeAssure>(this.resourceUrl, typeAssure, { observe: 'response' });
    }

    update(typeAssure: ITypeAssure): Observable<EntityResponseType> {
        return this.http.put<ITypeAssure>(this.resourceUrl, typeAssure, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ITypeAssure>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITypeAssure[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
