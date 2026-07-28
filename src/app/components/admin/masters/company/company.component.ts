import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../admin.service';
@Component({
  selector: 'app-company',
  templateUrl: './company.component.html',
  styleUrl: './company.component.css',

})
export class CompanyComponent implements OnInit {
  allCompanyList: Array<any> = [];
  page = 1
  perPage = 10
  key = ""
  constructor(private _adminService: AdminService) { }
  ngOnInit(): void {
    this.getAllCompaniesList()
  }
  // get all company list
  getAllCompaniesList() {
    this._adminService.getAllCompanies(this.page, this.perPage, '1', this.key).subscribe({
      next: (res: any) => {
        this.allCompanyList = res.data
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
  // delete company
  deleteCompany(id: any) {
    const isConfirmed = confirm('Are you sure you want to delete this company');
    if (!isConfirmed) {
      return;
    }
    this._adminService.deleteCompany(id).subscribe({
      next: (res: any) => {
        this.getAllCompaniesList();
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
  //for status Check 
  onCompanyStatusChange(event: any, id: any) {
    let status = 0;
    if (event.checked) {
      status = 1
    }
    this._adminService.onCompanyStatusChange(id, status).subscribe(({
      next: (res: any) => {
        alert(res.message)
        this.getAllCompaniesList()
      },
      error: (err: any) => {
        if (err.error.status == 422) {
          alert(err.error.message)
        } else {
          alert("Internal Server Error")
        }
      }
    }))
  }
}
