import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../admin.service';

@Component({
  selector: 'app-shift',
  templateUrl: './shift.component.html',
  styleUrl: './shift.component.css'
})
export class ShiftComponent implements OnInit {
  allShiftList: Array<any> = [];
  constructor(private _adminService: AdminService) {
  }
  ngOnInit(): void {
    this.getAllShiftList();
  }
  // get  all shift list
  getAllShiftList() {
    this._adminService.getAllShiftList().subscribe({
      next: (res: any) => {
        this.allShiftList = res.data
      },
      error: (err: any) => {
        if (err.error.status == 422) {
          alert(err.error.status)
        }
        else {
          alert("Internal Server Error")
        }
      }
    })
  }
  // delete shift
  deleteShift(id: any) {
    const isConfirmed = confirm('Are you sure you want to delete this shift')
    if (!isConfirmed) {
      return;
    }
    this._adminService.deleteShift(id).subscribe({
      next: (res: any) => {
        this.getAllShiftList();
      },
      error(err: any) {
        if (err.error.status == 422) {
          alert(err.error.message);
        } else {
          alert('Internal Server Error')
        }
      }
    })
  }
  // change Shift status
  onShiftStatusChange(event: any, id: any) {
    let status = 0;
    if (event.checked) {
      status = 1
    }
    this._adminService.onShiftChangeStatus(id, status).subscribe({
      next: (res: any) => {
        alert(res.message)
        this.getAllShiftList()
      },
      error: (err: any) => {
        if (err.eroor.status == 422) {
          alert(err.eroor.message)
        } else {
          alert("Internal Server Error")
        }
      }
    })
  }
}
