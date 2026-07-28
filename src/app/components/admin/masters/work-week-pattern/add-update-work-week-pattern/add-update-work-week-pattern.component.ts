import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../admin.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { elementAt } from 'rxjs';

@Component({
  selector: 'app-add-update-work-week-pattern',
  templateUrl: './add-update-work-week-pattern.component.html',
  styleUrl: './add-update-work-week-pattern.component.css'
})
export class AddUpdateWorkWeekPatternComponent implements OnInit {
  form!: FormGroup
  isEdit = false;
  allActiveCompanyList: Array<any> = [];
  work_week_pattern_id: any
  constructor(private _adminService: AdminService,
    private fb: FormBuilder,
    private route: Router,
    private activeRoute: ActivatedRoute
  ) {
  }
  ngOnInit(): void {
    this.createForm()
    this.getAllActiveCompanies()
    this.work_week_pattern_id = this.activeRoute.snapshot.params['id']
    if (this.work_week_pattern_id) {
      this.isEdit = true;
      this.getWorkWeekPatternById()
    }
  }
  createForm() {
    this.form = this.fb.group({
      company_id: ['', Validators.required],
      pattern_name: ['', Validators.required],
      working_days: ['', Validators.required],
      weekly_hours: ['', Validators.required]
    })
  }
  onSubmit() {
    console.log(this.form.value)
    this.isEdit ? this.update() : this.add()
  }
  get controls() {
    return this.form.controls
  }
  // add work week pattern
  add() {
    let data = this.form.value
    if (this.form.valid) {
      this._adminService.createWorkWeekPattern(data).subscribe({
        next: (res: any) => {
          alert(res.message)
          this.route.navigate(['/work-week-pattern'])
        },
        error: (err: any) => {
          if (err.error.status = 422) {
            alert(err.error.message)
          } else {
            alert('Internal Server Error')
          }
        }
      })
    }
    else {
      this.form.markAllAsTouched()
      alert("Please fill required fields")
    }
  }
  // update work week pattern
  update() {
    let data = this.form.value
    if (this.form.valid) {
      this._adminService.updateWorkWeekPattern(this.work_week_pattern_id, data).subscribe({
        next: (res: any) => {
          alert(res.message)
          this.route.navigate(['/work-week-pattern'])
        },
        error: (err: any) => {
          if (err.error.status = 422) {
            alert(err.error.message)
          }
          else {
            alert('Internal Server Error')
          }
        }
      })
    }
    else {
      this.form.markAllAsTouched()
      alert("Please fill required fields")
    }
  }
  //get  all active company list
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
  // get specific work week pattern
  getWorkWeekPatternById() {
    this._adminService.getWorkWeekPatternById(this.work_week_pattern_id).subscribe({
      next: (res: any) => {
        let data = res.data;
        console.log(res)
        this.controls['company_id'].patchValue(data.company_id)
        this.controls['pattern_name'].patchValue(data.pattern_name)
        this.controls['working_days'].patchValue(data.working_days)
        this.controls['weekly_hours'].patchValue(data.weekly_hours)
      }
    })
  }
}