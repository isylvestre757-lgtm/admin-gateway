import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ITestscroll } from 'app/shared/model/testscroll.model';

type EntityResponseType = HttpResponse<ITestscroll>;
type EntityArrayResponseType = HttpResponse<ITestscroll[]>;

@Injectable({ providedIn: 'root' })
export class TestscrollService {
    public resourceUrl = SERVER_API_URL + 'api/testscrolls';

    constructor(protected http: HttpClient) {}

    create(testscroll: ITestscroll): Observable<EntityResponseType> {
        return this.http.post<ITestscroll>(this.resourceUrl, testscroll, { observe: 'response' });
    }

    update(testscroll: ITestscroll): Observable<EntityResponseType> {
        return this.http.put<ITestscroll>(this.resourceUrl, testscroll, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ITestscroll>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITestscroll[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
