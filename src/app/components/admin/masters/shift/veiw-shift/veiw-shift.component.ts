import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../admin.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-veiw-shift',
  templateUrl: './veiw-shift.component.html',
  styleUrl: './veiw-shift.component.css'
})
export class VeiwShiftComponent implements OnInit {
  veiwSpecificShift: any = {};
  shift_id: any
  constructor(private _adminService: AdminService,
    private router: Router,
    private activeRoute: ActivatedRoute) { }
  ngOnInit(): void {
    this.shift_id = this.activeRoute.snapshot.params['id']
    if (this.shift_id) {
      this.getShiftById()
    }
  }
  // get specific shift by id
  getShiftById() {
    this._adminService.getShiftById(this.shift_id).subscribe({
      next: (res: any) => {
        this.veiwSpecificShift = res.data
      },
      error: (err: any) => {
        alert(err);
        if (err.error.status == 422) {
          alert(err.error.message)
        }
        else {
          alert("Internal Server Error")
        }
      }

    })
  }
}
