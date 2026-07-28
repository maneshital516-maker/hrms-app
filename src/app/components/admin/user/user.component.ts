import { Component, OnInit } from '@angular/core';
import { AdminService } from '../admin.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent implements OnInit {
  allUserList: Array<any> = [];
  constructor(private _adminService: AdminService) { }
  ngOnInit(): void {
    this.getAllUserList()
  }
  getAllUserList() {
    this._adminService.getAllUsersList().subscribe({
      next: (res: any) => {
        this.allUserList = res.data
      },
      error: (err: any) => {
        console.log(err)
      }
    })
  }
  // delete user
  deleteUser(id: any) {
    const isConfirmed = confirm('Are you sure you want to delete this user')
    if (!isConfirmed) {
      return
    }
    this._adminService.deleteUser(id).subscribe({
      next: (res: any) => {
        this.getAllUserList();
      },
      error: (err: any) => {
        if (err.error.status = 422) {
          alert(err.error.message)
        } else {
          alert('Internal Server Error')
        }
      }
    })
  }
  // change user status
  onUserStatusChange(event: any, id: any) {
    let status = 0;
    if (event.checked) {
      status = 1
    }
    this._adminService.onUserStatusChange(id, status).subscribe({
      next: (res: any) => {
        alert(res.message)
        this.getAllUserList()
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
