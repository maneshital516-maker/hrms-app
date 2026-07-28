import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../admin.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-veiw-work-week-pattern',
  templateUrl: './veiw-work-week-pattern.component.html',
  styleUrl: './veiw-work-week-pattern.component.css'
})
export class VeiwWorkWeekPatternComponent implements OnInit {
  veiwSpecificWorkWeekPattern: any = {};
  workWeekPattern_id: any
  constructor(private _adminService: AdminService,
    private router: Router,
    private activeRoute: ActivatedRoute
  ) { }
  ngOnInit(): void {
    this.workWeekPattern_id = this.activeRoute.snapshot.params['id']
    if (this.workWeekPattern_id) {
      this.getWorkWeekPatternById()
    }
  }
  // get specific work week pattern by id
  getWorkWeekPatternById() {
    this._adminService.getWorkWeekPatternById(this.workWeekPattern_id).subscribe({
      next: (res: any) => {
        this.veiwSpecificWorkWeekPattern = res.data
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
}

