import { Component, OnInit } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from '../../../admin.service';

@Component({
  selector: 'app-veiw-company',
  templateUrl: './veiw-company.component.html',
  styleUrl: './veiw-company.component.css'
})
export class VeiwCompanyComponent implements OnInit {
  veiwSpecificCompany: any = {};
  company_id: any

  constructor(private _adminService: AdminService,
    private router: Router,
    private activeRoute: ActivatedRoute
  ) {

  }
  ngOnInit(): void {
    this.company_id = this.activeRoute.snapshot.params['id']
    if (this.company_id) {
      this.getCompanyById(this.company_id);
    }
  }
  getCompanyById(id: any) {
    this._adminService.getCompanyById(id).subscribe({
      next: (res: any) => {
        this.veiwSpecificCompany = res.data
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
}
