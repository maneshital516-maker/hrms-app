import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from '../../../admin.service';
@Component({
  selector: 'app-add-update-department',
  templateUrl: './add-update-department.component.html',
  styleUrl: './add-update-department.component.css'
})
export class AddUpdateDepartmentComponent implements OnInit {
  form!: FormGroup;
  department_id: any;
  isEdit = false
  constructor(private _adminService: AdminService,
    private fb: FormBuilder,
    private router: Router,
    private activeRoute: ActivatedRoute) {
  }
  ngOnInit(): void {
    this.createForm()
    this.department_id = this.activeRoute.snapshot.params['id']
    if (this.department_id) {
      this.isEdit = true;
      this.getDepartmentById()
    }
  }
  createForm() {
    this.form = this.fb.group({
      department_name: ['', Validators.required],
    })
  }
  get controls() {
    return this.form.controls
  }
  onSubmit() {
    console.log(this.form.value)
    this.isEdit ? this.update() : this.add()
  }
  // add new department
  add() {
    let data = this.form.value;
    if (this.form.valid) {
      this._adminService.createDepartment(data).subscribe({
        next: (res: any) => {
          alert(res.message);
          this.router.navigate(['/department'])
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
    }
    else {
      this.form.markAllAsTouched()
      alert("Please fill required fields")
    }
  }
  //update department
  update() {
    let data = this.form.value;
    if (this.form.valid) {
      this._adminService.updateDepartment(this.department_id, data).subscribe({
        next: (res: any) => {
          alert(res.message);
          this.router.navigate(['/department'])
        },
        error: (err: any) => {
          alert(err);
          if (err.error.status == 422) {
            alert(err.error.message)
          }
          else {
            alert("Internal server error")
          }
        }
      })
    }
    else {
      this.form.markAllAsTouched()
      alert("Please fill required fields")
    }
  }
  // get the specific department
  getDepartmentById() {
    this._adminService.getDepartmentById(this.department_id).subscribe({
      next: (res: any) => {
        let data = res.data;
        this.controls['department_name'].patchValue(data.department_name)
      }
    })
  }
}