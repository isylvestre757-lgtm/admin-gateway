import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IExclusionService } from 'app/shared/model/exclusion-service.model';

type EntityResponseType = HttpResponse<IExclusionService>;
type EntityArrayResponseType = HttpResponse<IExclusionService[]>;

@Injectable({ providedIn: 'root' })
export class ExclusionServiceService {
    public resourceUrl = SERVER_API_URL + 'api/exclusion-services';

    constructor(protected http: HttpClient) {}

    create(exclusionService: IExclusionService): Observable<EntityResponseType> {
        return this.http.post<IExclusionService>(this.resourceUrl, exclusionService, { observe: 'response' });
    }

    update(exclusionService: IExclusionService): Observable<EntityResponseType> {
        return this.http.put<IExclusionService>(this.resourceUrl, exclusionService, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IExclusionService>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IExclusionService[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
