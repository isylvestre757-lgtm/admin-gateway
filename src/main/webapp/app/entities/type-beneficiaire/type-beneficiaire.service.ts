import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ITypeBeneficiaire } from 'app/shared/model/type-beneficiaire.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<ITypeBeneficiaire>;
type EntityArrayResponseType = HttpResponse<ITypeBeneficiaire[]>;

@Injectable({ providedIn: 'root' })
export class TypeBeneficiaireService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/type-beneficiaires';
    private header :HttpHeaders;

    constructor(protected http: HttpClient,private authServerProvider: AuthServerProvider) {
        this.header= new HttpHeaders()
             .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
             .set('Accept', 'application/json')
             .set('Content-Type', 'application/json');
     }

    create(typeBeneficiaire: ITypeBeneficiaire): Observable<EntityResponseType> {
        return this.http.post<ITypeBeneficiaire>(this.resourceUrl, typeBeneficiaire, { headers: this.header , observe: 'response' });
    }

    update(typeBeneficiaire: ITypeBeneficiaire): Observable<EntityResponseType> {
        return this.http.put<ITypeBeneficiaire>(this.resourceUrl, typeBeneficiaire, { headers: this.header , observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ITypeBeneficiaire>(`${this.resourceUrl}/${id}`, { headers: this.header , observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITypeBeneficiaire[]>(this.resourceUrl, { params: options, headers: this.header , observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header , observe: 'response' });
    }
}
