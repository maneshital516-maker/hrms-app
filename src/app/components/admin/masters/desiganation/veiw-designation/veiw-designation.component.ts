import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../admin.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ElementSchemaRegistry } from '@angular/compiler';

@Component({
  selector: 'app-veiw-designation',
  templateUrl: './veiw-designation.component.html',
  styleUrl: './veiw-designation.component.css'
})
export class VeiwDesignationComponent implements OnInit {
  veiwSpecificDesignation: any = {};
  designation_id: any
  constructor(private _adminService: AdminService,
    private router: Router,
    private activeRoute: ActivatedRoute) { }

  ngOnInit(): void {
    this.designation_id = this.activeRoute.snapshot.params['id']
    if (this.designation_id) {
      this.getByIdSpecificDesignation()
    }
  }
  // get Specific designation by id
  getByIdSpecificDesignation() {
    this._adminService.getDesignationById(this.designation_id).subscribe({
      next: (res: any) => {
        this.veiwSpecificDesignation = res.data
      },
      error: (err: any) => {
        if (err.error.status == 422) {
          alert(err.error.message)
        }
        else {
          alert("Internal server eroor")
        }
      }
    })
  }

}
