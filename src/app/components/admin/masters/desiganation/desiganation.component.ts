import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../admin.service';

@Component({
  selector: 'app-desiganation',
  templateUrl: './desiganation.component.html',
  styleUrl: './desiganation.component.css'
})
export class DesiganationComponent implements OnInit {
  allDesignationList: Array<any> = [];
  constructor(private _adminService: AdminService) { }
  ngOnInit(): void {
    this.getAllDesignationList()
  }
  // get all designation list
  getAllDesignationList() {
    this._adminService.getAllDesignationList().subscribe({
      next: (res: any) => {
        this.allDesignationList = res.data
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
  // delete
  deleteDesignation(id: any) {
    const isConfirmed = confirm('Are you sure you want to delete this designation');
    if (!isConfirmed) {
      return;
    }
    this._adminService.deleteDesignation(id).subscribe({
      next: (res: any) => {
        this.getAllDesignationList();
        console.log(res);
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
  // status check
  onDesignationStatusChange(event: any, id: any) {
    let status = 0;
    if (event.checked) {
      status = 1
    }
    this._adminService.onDesignationChangeStatus(id, status).subscribe(({
      next: (res: any) => {
        alert(res.message)
        this.getAllDesignationList()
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
