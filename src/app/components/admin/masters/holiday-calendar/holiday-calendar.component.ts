import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../admin.service';
@Component({
  selector: 'app-holiday-calendar',
  templateUrl: './holiday-calendar.component.html',
  styleUrl: './holiday-calendar.component.css'
})
export class HolidayCalendarComponent implements OnInit {
  allHolidayCalendarList: Array<any> = [];
  allActiveAllCalendarList: Array<any> = [];
  constructor(private _adminService: AdminService,
  ) { }
  ngOnInit(): void {
    this.getAllHolidayCalenadar()
  }
  // get all holiday calendar list
  getAllHolidayCalenadar() {
    this._adminService.getAllHolidayCalendarList().subscribe({
      next: (res: any) => {
        this.allHolidayCalendarList = res.data
      },
      error: (err: any) => {
        if (err.error.message) {
          alert(err.error.message)
        }
        else {
          alert("Internal Server Error")
        }
      }
    })
  }
  // status check
  onHolidayCalendartatusChange(event: any, id: any) {
    let status = 0;
    if (event.checked) {
      status = 1
    }
    this._adminService.onHolidayCalendarChangeStatus(id, status).subscribe({
      next: (res: any) => {
        alert(res.message)
        this.getAllHolidayCalenadar()
      },
      error: (err: any) => {
        if (err.error.status = 422) {
          alert(err.error.message)
        }
        else {
          alert("Internal Server Error")
        }
      }
    })
  }

}
