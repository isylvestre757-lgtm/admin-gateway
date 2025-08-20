import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IExclusionMedicament } from 'app/shared/model/exclusion-medicament.model';

type EntityResponseType = HttpResponse<IExclusionMedicament>;
type EntityArrayResponseType = HttpResponse<IExclusionMedicament[]>;

@Injectable({ providedIn: 'root' })
export class ExclusionMedicamentService {
    public resourceUrl = SERVER_API_URL + 'api/exclusion-medicaments';

    constructor(protected http: HttpClient) {}

    create(exclusionMedicament: IExclusionMedicament): Observable<EntityResponseType> {
        return this.http.post<IExclusionMedicament>(this.resourceUrl, exclusionMedicament, { observe: 'response' });
    }

    update(exclusionMedicament: IExclusionMedicament): Observable<EntityResponseType> {
        return this.http.put<IExclusionMedicament>(this.resourceUrl, exclusionMedicament, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IExclusionMedicament>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IExclusionMedicament[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
