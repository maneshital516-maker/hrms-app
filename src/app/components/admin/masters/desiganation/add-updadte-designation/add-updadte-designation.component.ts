import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../admin.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-add-updadte-designation',
  templateUrl: './add-updadte-designation.component.html',
  styleUrl: './add-updadte-designation.component.css'
})
export class AddUpdadteDesignationComponent implements OnInit {
  form!: FormGroup;
  designation_id: any
  isEdit = false
  allActiveCompanylist: Array<any> = [];
  constructor(private _adminService: AdminService,
    private fb: FormBuilder,
    private router: Router,
    private activeRoute: ActivatedRoute,
  ) { }
  ngOnInit(): void {
    this.getAllActiveCompaniesList()
    this.createForm()
    this.designation_id = this.activeRoute.snapshot.params['id']
    if (this.designation_id) {
      this.isEdit = true;
      this.getDesignationById(this.designation_id)
    }
  }
  createForm() {
    this.form = this.fb.group({
      designation_type: ['', Validators.required],
      company_id: ['', Validators.required],
      description: [''],
    })
  }
  get controls() {
    return this.form.controls
  }
  onSubmit() {
    console.log(this.form.value)
    this.isEdit ? this.update() : this.add()
  }
  // add designation
  add() {
    let data = this.form.value;
    if (this.form.valid) {
      this._adminService.createDesignation(data).subscribe({
        next: (res: any) => {
          alert(res.message);
          this.router.navigate(['/designation'])
        },
        error: (err: any) => {
          if (err.error.status == 422) {
            alert(err.error.message)
          }
          else {
            alert("Internal Server Error")
          }
        }
      })
    }
    else {
      this.form.markAllAsTouched()
      alert("Please fill required fields")
    }
  }
  // update desigantion
  update() {
    let data = this.form.value;
    if (this.form.valid) {
      this._adminService.updateDesignation(this.designation_id, data).subscribe({
        next: (res: any) => {
          alert(res.message);
          this.router.navigate(['/designation'])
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
      this.form.markAllAsTouched()
      alert("Please fill required fields")
    }
  }
  // get the all active companies
  getAllActiveCompaniesList() {
    this._adminService.getActiveCompanies().subscribe({
      next: (res: any) => {
        this.allActiveCompanylist = res.data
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
  // get specific designation
  getDesignationById(designation_id: any) {
    this._adminService.getDesignationById(this.designation_id).subscribe({
      next: (res: any) => {
        let data = res.data;
        this.controls['designation_type'].patchValue(data.designation_type)
        this.controls['company_id'].patchValue(data.company_id)
        this.controls['description'].patchValue(data.description)
      }
    })
  }
}

