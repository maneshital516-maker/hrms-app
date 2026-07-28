import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthServiceService } from '../auth-service.service';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedService } from '../../../shared/shared.service';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  form!: FormGroup;
  constructor(private _authservice: AuthServiceService,
    private _sharedService: SharedService,
    private fb: FormBuilder,
    private router: Router,
    private activeRoute: ActivatedRoute
  ) { }
  ngOnInit(): void {
    this.createForm()
  }
  onLogin() {
    console.log(this.form)
    this.userLogin()
  }
  createForm() {
    this.form = this.fb.group({
      email_id: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    })
  }
  userLogin() {
    let data = this.form.value;
    if (this.form.valid) {
      this._authservice.userLogin(data).subscribe({
        next: (res: any) => {
          alert(res.message);
          console.log(res)
          if (res.status == 200) {
            this._sharedService.setIsLogin(true)
            localStorage.setItem('isLogin', 'true')
          }
          this.router.navigate(['/admin-dashboard'])
        },
        error: (err: any) => {
          if (err.error.status == 422) {
            alert(err.error.message)
          } else {
            alert("Internal Server Error")
          }
        }
      })
    }
    else {

    }
  }
}