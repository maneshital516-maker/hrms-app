import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from '../../admin.service';

@Component({
  selector: 'app-veiw-user',
  templateUrl: './veiw-user.component.html',
  styleUrl: './veiw-user.component.css'
})
export class VeiwUserComponent implements OnInit {
  veiwSpecificUser: any = {};
  user_id: any
  constructor(private admin_Service: AdminService,
    private router: Router,
    private activeRoute: ActivatedRoute
  ) { }
  ngOnInit(): void {
    this.user_id = this.activeRoute.snapshot.params['id']
    if (this.user_id) {
      this.getUserById()
    }
  }
  getUserById() {
    this.admin_Service.getUserById(this.user_id).subscribe({
      next: (res: any) => {
        this.veiwSpecificUser = res.users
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
}



