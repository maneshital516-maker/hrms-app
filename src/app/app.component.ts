import { Component, OnInit } from '@angular/core';
import { SharedService } from './shared/shared.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  isLogin = false
  constructor(private _sharedService: SharedService) { }
  ngOnInit(): void {
    let isLoggedIn: any = localStorage.getItem('isLogin')
    this._sharedService.isLogin$.subscribe({
      next: (res: any) => {
        console.log('res', res);
        this.isLogin = res;
      }
    })
    if (JSON.parse(isLoggedIn)) {
      this.isLogin = true
    }
    console.log(this.isLogin);
  }
}
