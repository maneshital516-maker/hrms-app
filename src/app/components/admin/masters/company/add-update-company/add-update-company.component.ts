import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from '../../../admin.service';

@Component({
  selector: 'app-add-update-company',
  templateUrl: './add-update-company.component.html',
  styleUrl: './add-update-company.component.css'
})
export class AddUpdateCompanyComponent implements OnInit {
  form!: FormGroup;
  company_id: any;
  isEdit = false
  constructor
    (private _adminService: AdminService,
      private fb: FormBuilder,
      private router: Router,
      private activeRoute: ActivatedRoute
    ) { }
  ngOnInit(): void {
    this.createForm()
    this.company_id = this.activeRoute.snapshot.params['id']
    if (this.company_id) {
      this.isEdit = true;
      this.getCompanyById()
    }
  }
  createForm() {
    this.form = this.fb.group({
      company_name: ['', Validators.required],
      description: [''],
      address: ['', Validators.required],
      email_id: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(13)]],
      mobile_number: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]]
    })
  }
  get controls() {
    return this.form.controls
  }
  onSubmit() {
    console.log(this.form)
    this.isEdit ? this.update() : this.add()
  }
  // add new company
  add() {
    let data = this.form.value;
    if (this.form.valid) {
      this._adminService.createCompany(data).subscribe({
        next: (res: any) => {
          alert(res.message);
          this.router.navigate(['/company'])
        },
        error: (err: any) => {
          if (err.error.status == 422) {
            alert(err.error.message)
          } else {
            alert("Internal Server Error")
          }
        }
      })
    } else {
      this.form.markAllAsTouched()
      alert("Please fill required fields")
    }
  }
  // update company
  update() {
    let data = this.form.value;
    if (this.form.valid) {
      this._adminService.updateCompany(this.company_id, data).subscribe({
        next: (res: any) => {
          alert(res.message);
          this.router.navigate(['/company'])
        },
        error: (err: any) => {
          if (err.error.status == 422) {
            alert(err.error.message)
          }
          else {
            alert("Internal server error")
          }
        }
      })
    } else {
      this.form.markAllAsTouched()
      alert("Please fill required fields")
    }
  }
  //get the specific company
  getCompanyById() {
    this._adminService.getCompanyById(this.company_id).subscribe({
      next: (res: any) => {
        let data = res.data;
        this.controls['company_name'].patchValue(data.company_name)
        this.controls['email_id'].patchValue(data.email_id)
        this.controls['address'].patchValue(data.address)
        this.controls['phone'].patchValue(data.phone)
        this.controls['mobile_number'].patchValue(data.mobile_number)
        this.controls['description'].patchValue(data.description)
      }
    })
  }
}