import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IParametrage } from 'app/shared/model/parametrage.model';

type EntityResponseType = HttpResponse<IParametrage>;
type EntityArrayResponseType = HttpResponse<IParametrage[]>;

@Injectable({ providedIn: 'root' })
export class ParametrageService {
    public resourceUrl = SERVER_API_URL + 'api/parametrages';

    constructor(protected http: HttpClient) {}

    create(parametrage: IParametrage): Observable<EntityResponseType> {
        return this.http.post<IParametrage>(this.resourceUrl, parametrage, { observe: 'response' });
    }

    update(parametrage: IParametrage): Observable<EntityResponseType> {
        return this.http.put<IParametrage>(this.resourceUrl, parametrage, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IParametrage>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IParametrage[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
