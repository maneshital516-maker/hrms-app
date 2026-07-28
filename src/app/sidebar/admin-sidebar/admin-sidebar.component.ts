import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SharedService } from '../../shared/shared.service';
@Component({
  selector: 'app-admin-sidebar',
  templateUrl: './admin-sidebar.component.html',
  styleUrl: './admin-sidebar.component.css'
})
export class AdminSidebarComponent implements OnInit {
  isLogin = false
  constructor(
    private router: Router,
    private _sharedService: SharedService
  ) { }
  ngOnInit(): void {
    let isLoggedIn: any = localStorage.getItem('isLogin')
    this._sharedService.isLogin$.subscribe({
      next: (res: any) => {
        if (res) {
          this.isLogin = res;
          console.log("hii");
        }
      }
    })
    if (JSON.parse(isLoggedIn)) {
      console.log("Hoos");

      this.isLogin = true
    }
    console.log(this.isLogin);
  }
  onLogout() {
    this._sharedService.setIsLogin(false)
    localStorage.clear();
    this.isLogin = false
    this.router.navigate([''])
    console.log("islogin", this.isLogin);
  }
}