import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../admin.service';


@Component({
  selector: 'app-department',
  templateUrl: './department.component.html',
  styleUrl: './department.component.css'
})
export class DepartmentComponent implements OnInit {
  allDepartmentList: Array<any> = [];
  constructor(private _adminService: AdminService) {
  }
  ngOnInit(): void {
    this.getAllDepartmentList()
  }
  // get all department list
  getAllDepartmentList() {
    this._adminService.getAllDepartmentList().subscribe({
      next: (res: any) => {
        this.allDepartmentList = res.data
      },
      error: (err: any) => {
        if (err.error.status == 422) {
          alert(err.error.message);
        } else {
          alert("Internal Server Error")
        }
      }
    })
  }
  // delete department
  deleteDepartment(id: any) {
    const isConfirmed = confirm('Are you sure you want to delete this department');
    if (!isConfirmed) {
      return;
    }
    this._adminService.deleteDepartment(id).subscribe({
      next: (res: any) => {
        this.getAllDepartmentList();
      },
      error(err: any) {
        if (err.error.status == 422) {
          alert(err.error.message);
        } else {
          alert("Internal Server Error")
        }
      }
    })
  }
  // check department status
  onDepartmentChangeStatus(event: any, id: any) {
    let status = 0;
    if (event.checked) {
      status = 1
    }
    this._adminService.onDepartmentChangeStatus(id, status).subscribe({
      next: (res: any) => {
        alert(res.message)
        this.getAllDepartmentList();
      },
      error: (err: any) => {
        if (err.error.status == 422) {
          alert(err.error.message)
        }
        else {
          alert("Internal Server Error");
        }
      }
    })
  }
}