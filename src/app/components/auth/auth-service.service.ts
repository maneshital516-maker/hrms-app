import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {
  isLoggedIn = new BehaviorSubject<boolean>(false);
  baseUrl: any = environment.baseUrl
  constructor(private http: HttpClient) { }
  // user Login
  userLogin(data: any): Observable<any> {
    return this.http.post(this.baseUrl + 'user/login', data)
  }
}
