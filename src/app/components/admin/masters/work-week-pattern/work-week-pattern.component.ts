import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../admin.service';
@Component({
  selector: 'app-work-week-pattern',
  templateUrl: './work-week-pattern.component.html',
  styleUrl: './work-week-pattern.component.css'
})
export class WorkWeekPatternComponent implements OnInit {
  allWorkWeekPatternsList: Array<any> = [];
  constructor(private _adminService: AdminService
  ) { }
  ngOnInit(): void {
    this.getAllWorkWeekPatternsList()
  }
  // get all list of all work pattern list 
  getAllWorkWeekPatternsList() {
    this._adminService.getAllWorkWeekPatternsList().subscribe({
      next: (res: any) => {
        console.log(res)
        this.allWorkWeekPatternsList = res.data
      },
      error: (err: any) => {
        if (err.error.status = 422) {
          alert(err.error.message)
        } else {
          alert("Internal Server Error")
        }
      }
    })
  }
  // delete 
  deleteWorkWeekPattern(id: any) {
    const isConfirmed = confirm('Are you sure you want to delete this work week pattern')
    if (!isConfirmed) {
      return
    }
    this._adminService.deleteWorkWeekPattern(id).subscribe({
      next: (res: any) => {
        console.log(res)
        this.getAllWorkWeekPatternsList();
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
  // status check
  onWorkWeekPatternChangeStatus(event: any, id: any) {
    let status = 0;
    if (event.checked) {
      status = 1
    }
    this._adminService.onWorkWeekPatternChangeStatus(id, status).subscribe({
      next: (res: any) => {
        alert(res.message)
        this.getAllWorkWeekPatternsList()
      },
      error: (err: any) => {
        if (err.errr.status == 422) {
          alert(err.error.message)
        } else {
          alert("Internal Server Error")
        }
      }
    })
  }
}