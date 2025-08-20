import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IPermission } from 'app/shared/model/permission.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<IPermission>;
type EntityArrayResponseType = HttpResponse<IPermission[]>;

@Injectable({ providedIn: 'root' })
export class PermissionService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/permissions';
    public resourceRoleUrl = SERVER_API_ADMIN_URL + 'api/permissions/roles';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(permission: IPermission): Observable<EntityResponseType> {
        return this.http.post<IPermission>(this.resourceUrl, permission, { headers: this.header, observe: 'response' });
    }

    update(permission: IPermission): Observable<EntityResponseType> {
        return this.http.put<IPermission>(this.resourceUrl, permission, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IPermission>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IPermission[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
    }

    queryByRole(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IPermission[]>(this.resourceRoleUrl, { params: options, headers: this.header, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }
}
