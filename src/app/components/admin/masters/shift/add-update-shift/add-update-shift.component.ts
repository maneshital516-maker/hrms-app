import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../admin.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-add-update-shift',
  templateUrl: './add-update-shift.component.html',
  styleUrl: './add-update-shift.component.css'
})
export class AddUpdateShiftComponent implements OnInit {
  form!: FormGroup
  isEdit = false;
  allActiveCompanyList: Array<any> = [];
  shift_id: any;
  item: any;
  constructor(private _adminService: AdminService,
    private fb: FormBuilder,
    private router: Router,
    private activeRoute: ActivatedRoute
  ) { }
  ngOnInit(): void {
    this.getAllActiveCompanies()
    this.createForm()
    this.shift_id = this.activeRoute.snapshot.params['id']
    if (this.shift_id) {
      this.isEdit = true;
      this.getShiftById()
    }
  }
  createForm() {
    this.form = this.fb.group({
      company_id: ['', Validators.required],
      shift_type_name: ['', Validators.required],
      start_time: ['', Validators.required],
      end_time: ['', Validators.required],
      break_minutes: ['', Validators.required]
    })
  }
  onSubmit() {
    console.log(this.form.value)
    this.isEdit ? this.update() : this.add()
  }
  get controls() {
    return this.form.controls
  }
  // add shift
  add() {
    let data = this.form.value;
    if (this.form.valid) {
      this._adminService.addShiftType(data).subscribe({
        next: (res: any) => {
          alert(res.message);
          this.router.navigate(['/shift'])
        },
        error: (err: any) => {
          if (err.error.status == 422) {
            alert(err.error.message)
          } else {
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
  // update Shift
  update() {
    let data = this.form.value;
    if (this.form.valid) {
      this._adminService.updateShift(this.shift_id, data).subscribe({
        next: (res: any) => {
          alert(res.message);
          this.router.navigate(['/shift'])
        },
        error: (err: any) => {
          console.log(err);
          if (err.error.status == 422) {
            alert(err.error.message)
          } else {
            ("Internal servver error")
          }
        }
      })
    }
    else {
      this.form.markAllAsTouched()
      alert("Please fill required fields")
    }
  }
  //  get the all active companylist
  getAllActiveCompanies() {
    this._adminService.getActiveCompanies().subscribe({
      next: (res: any) => {
        this.allActiveCompanyList = res.data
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
  // get the specific shift
  getShiftById() {
    this._adminService.getShiftById(this.shift_id).subscribe({
      next: (res: any) => {
        let data = res.data;
        console.log(res)
        this.controls['company_id'].patchValue(data.company_id)
        this.controls['shift_type_name'].patchValue(data.shift_type_name)
        this.controls['start_time'].patchValue(data.start_time)
        this.controls['end_time'].patchValue(data.end_time)
        this.controls['break_minutes'].patchValue(data.break_minutes)
      }
    })
  }
}


