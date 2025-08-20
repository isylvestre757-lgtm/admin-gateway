import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IServiceoffertMedicament } from 'app/shared/model/serviceoffert-medicament.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';

type EntityResponseType = HttpResponse<IServiceoffertMedicament>;
type EntityArrayResponseType = HttpResponse<IServiceoffertMedicament[]>;

@Injectable({ providedIn: 'root' })
export class ServiceoffertMedicamentService {
    public resourceUrl = SERVER_API_URL + 'api/serviceoffert-medicaments';

    public resourceUrlMedicamentsByServiceOffert = SERVER_API_ADMIN_URL + 'api/serviceoffert-medicaments/serviceoffert';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    queryMedicamentsByServiceOffert(serviceoffertId: number, idMedicaments: string): Observable<EntityArrayResponseType> {
        return this.http.get<any[]>(
            `${this.resourceUrlMedicamentsByServiceOffert}?serviceoffertId=${serviceoffertId}&idMedicaments=${idMedicaments}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }

    create(serviceoffertMedicament: IServiceoffertMedicament): Observable<EntityResponseType> {
        return this.http.post<IServiceoffertMedicament>(this.resourceUrl, serviceoffertMedicament, { observe: 'response' });
    }

    update(serviceoffertMedicament: IServiceoffertMedicament): Observable<EntityResponseType> {
        return this.http.put<IServiceoffertMedicament>(this.resourceUrl, serviceoffertMedicament, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IServiceoffertMedicament>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IServiceoffertMedicament[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
