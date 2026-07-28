import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from '../../admin.service';


@Component({
  selector: 'app-add-update-user',
  templateUrl: './add-update-user.component.html',
  styleUrl: './add-update-user.component.css'
})
export class AddUpdateUserComponent implements OnInit {
  form!: FormGroup
  isEdit = false;
  allActiveRoleList: Array<any> = [{
    role_id: '1',
    role_name: 'Admin'
  },
  {
    role_id: '2',
    role_name: 'Manager'
  },
  ];
  allActiveUserList: Array<any> = [];
  user_id: any;
  constructor(private _adminService: AdminService,
    private Fb: FormBuilder,
    private router: Router,
    private activeRoute: ActivatedRoute

  ) { }
  ngOnInit(): void {
    this.createForm()
    this.user_id = this.activeRoute.snapshot.params['id']
    if (this.user_id) {
      this.isEdit = true;
      this.getUserById(this.user_id)
    }
  }
  createForm() {
    this.form = this.Fb.group({
      user_name: ['', Validators.required],
      email_id: ['', [Validators.required, Validators.email]],
      mobile_number: ['', [Validators.required, Validators.maxLength(10), Validators.pattern(/^[0-9]{10}$/)]],
      role_id: ['', Validators.required],
      password: ['', Validators.required]
    })
  }
  onSubmit() {
    this.isEdit ? this.update() : this.add()
  }
  get controls() {
    return this.form.controls
  }
  // add new user
  add() {
    let data = this.form.value;
    if (this.form.valid) {
      this._adminService.createUser(data).subscribe({
        next: (res: any) => {
          alert("user add succesfully")
          this.router.navigate(['/user'])
        },
        error: (err: any) => {
          if (err.error.status = 422) {
            alert(err.error.message)
          }
          else {
            ("Internal Server Error")
          }
        }
      })
    }
    else {
      this.form.markAllAsTouched()
      alert("Please fill required fields")
    }
  }
  // update user
  update() {
    let data = this.form.value;
    if (this.form.valid) {
      this._adminService.updateUser(this.user_id, data).subscribe({
        next: (res: any) => {
          console.log(data)
          alert(res.message)
        },
        error: (err: any) => {
          if (err.error.status = 422) {
            alert(err.error.message)
          }
          else {
            ("Internal server error")
          }
        }
      })
    }
    else {
      this.form.markAllAsTouched()
      alert("Please fill required fields")
    }
  }
  // get the specific user
  getUserById(id: any) {
    this._adminService.getUserById(this.user_id).subscribe({
      next: (res: any) => {
        let data: any = res.users;
        this.controls['user_name'].patchValue(data.user_name)
        this.controls['email_id'].patchValue(data.email_id)
        this.controls['mobile_number'].patchValue(data.mobile_number)
        this.controls['role_id'].patchValue(data.role_id)
        this.controls['password'].patchValue(data.password)
      }
    })
  }
}