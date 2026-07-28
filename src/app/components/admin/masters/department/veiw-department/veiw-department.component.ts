import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../admin.service';
import { ActivatedRoute, Route, Router } from '@angular/router';

@Component({
  selector: 'app-veiw-department',
  templateUrl: './veiw-department.component.html',
  styleUrl: './veiw-department.component.css'
})
export class VeiwDepartmentComponent implements OnInit {
  department_id: any
  veiwSpecificDepartment: any = {}
  constructor(private _adminService: AdminService,
    private router: Router,
    private activeRoute: ActivatedRoute
  ) { }
  ngOnInit(): void {
    this.department_id = this.activeRoute.snapshot.params['id']
    if (this.department_id) {
      this.getDepartmentById();
    }
  }
  getDepartmentById() {
    this._adminService.getDepartmentById(this.department_id).subscribe({
      next: (res: any) => {
        this.veiwSpecificDepartment = res.data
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
}

