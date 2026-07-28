import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedService {
  isLoggedInSubject = new BehaviorSubject(false)
  isLogin$ = this.isLoggedInSubject.asObservable()
  constructor() { }
  setIsLogin(value: any) {
    console.log(value);
    this.isLoggedInSubject.next(value)
  }
}
