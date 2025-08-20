import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IExclusionPrestation } from 'app/shared/model/exclusion-prestation.model';

type EntityResponseType = HttpResponse<IExclusionPrestation>;
type EntityArrayResponseType = HttpResponse<IExclusionPrestation[]>;

@Injectable({ providedIn: 'root' })
export class ExclusionPrestationService {
    public resourceUrl = SERVER_API_URL + 'api/exclusion-prestations';

    constructor(protected http: HttpClient) {}

    create(exclusionPrestation: IExclusionPrestation): Observable<EntityResponseType> {
        return this.http.post<IExclusionPrestation>(this.resourceUrl, exclusionPrestation, { observe: 'response' });
    }

    update(exclusionPrestation: IExclusionPrestation): Observable<EntityResponseType> {
        return this.http.put<IExclusionPrestation>(this.resourceUrl, exclusionPrestation, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IExclusionPrestation>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IExclusionPrestation[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
