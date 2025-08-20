import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IPyramideSanitaire } from 'app/shared/model/pyramide-sanitaire.model';
import { AuthServerProvider } from 'app/core';
import { IPyramideSanitaireTreeTable } from 'app/shared/model/pyramide-sanitaire-treetable.model';

type EntityResponseType = HttpResponse<IPyramideSanitaire>;
type EntityArrayResponseType = HttpResponse<IPyramideSanitaire[]>;
type EntityArrayResponseType2 = HttpResponse<IPyramideSanitaireTreeTable[]>;

@Injectable({ providedIn: 'root' })
export class PyramideSanitaireService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/pyramide-sanitaires';
    public resourceUrlPyramideByRegion = SERVER_API_ADMIN_URL + 'api/pyramide-sanitaires/region';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(pyramideSanitaire: IPyramideSanitaire): Observable<EntityResponseType> {
        return this.http.post<IPyramideSanitaire>(this.resourceUrl, pyramideSanitaire, { headers: this.header, observe: 'response' });
    }

    update(pyramideSanitaire: IPyramideSanitaire): Observable<EntityResponseType> {
        return this.http.put<IPyramideSanitaire>(this.resourceUrl, pyramideSanitaire, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IPyramideSanitaire>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IPyramideSanitaire[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
    }

    queryAll(): Observable<EntityArrayResponseType> {
        return this.http.get<IPyramideSanitaire[]>(`${this.resourceUrl}/all`, { headers: this.header, observe: 'response' });
    }

    queryAllDistrict(): Observable<EntityArrayResponseType> {
        return this.http.get<IPyramideSanitaire[]>(`${this.resourceUrl}/districts`, { headers: this.header, observe: 'response' });
    }

    queryTreeData(req?: any): Observable<EntityArrayResponseType2> {
        const options = createRequestOption(req);
        return this.http.get<IPyramideSanitaireTreeTable[]>(`${this.resourceUrl}/treetable`, {
            params: options,
            headers: this.header,
            observe: 'response'
        });
    }

    getPyramideByRegion(regionId: number): Observable<EntityArrayResponseType> {
        return this.http.get<IPyramideSanitaire[]>(`${this.resourceUrlPyramideByRegion}/${regionId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }
}
