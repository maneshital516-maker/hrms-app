import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../admin.service';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-add-update-holiday-calendar',
  templateUrl: './add-update-holiday-calendar.component.html',
  styleUrl: './add-update-holiday-calendar.component.css'
})
export class AddUpdateHolidayCalendarComponent implements OnInit {
  form!: FormGroup;
  holiday_calendar_id: any
  holiday_calendar_detail_id: any
  isEdit = false
  allActiveCompanylist: Array<any> = [];
  constructor(private _adminService: AdminService,
    private fb: FormBuilder,
    private router: Router,
    private activeRoute: ActivatedRoute,
    private datePipe: DatePipe
  ) { }
  ngOnInit(): void {
    this.createForm()
    this.getAllActiveCompaniesList()
    this.holiday_calendar_id = this.activeRoute.snapshot.params['id']
    if (this.holiday_calendar_id) {
      this.isEdit = true;
      this.getHolidayCalendarById()
    }

  }
  createForm() {
    this.form = this.fb.group({
      company_id: ['', Validators.required],
      calendar_name: ['', Validators.required],
      description: [''],
      holidayCalendarDetails: this.fb.array([this.newHolidayDetail()])
    })
  }
  get controls() {
    return this.form.controls
  }
  get getHolidayDetialsArray() {
    return this.form.get('holidayCalendarDetails') as FormArray
  }
  newHolidayDetail() {
    return this.fb.group({
      holiday_calendar_detail_id: '',
      holiday_name: ['', Validators.required],
      holiday_date: ['', Validators.required],
      description: []
    })
  }
  addHolidayDetail() {
    this.getHolidayDetialsArray.push(this.newHolidayDetail())
  }
  removeHolidayDetail(i: number) {
    this.getHolidayDetialsArray.removeAt(i)
  }
  onSubmit() {

    this.isEdit ? this.update() : this.add()
  }
  // add holiday calendar
  add() {
    let data = this.form.value;
    if (this.form.valid) {
      this._adminService.createHolidayCalendar(data).subscribe({
        next: (res: any) => {
          alert(res.message);
          this.router.navigate(['/holiday-calendar'])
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
    else {
      this.form.markAllAsTouched()
      alert("please fill required fields")

    }
  }
  //  update holiday calendar
  update() {
    let data = this.form.value;
    if (this.form.valid) {
      this._adminService.updateHolidayCalendar(this.holiday_calendar_id, data).subscribe({
        next: (res: any) => {
          alert(res.message);
          this.router.navigate(['holiday-calendar'])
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
    else {
      this.form.markAllAsTouched()
      alert("please fill required fields")
    }
  }
  // get all active company list
  getAllActiveCompaniesList() {
    this._adminService.getActiveCompanies().subscribe({
      next: (res: any) => {
        this.allActiveCompanylist = res.data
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
  // get the specific value holiday calendar
  getHolidayCalendarById() {
    this._adminService.getHolidayCalendarById(this.holiday_calendar_id).subscribe({
      next: (res: any) => {
        let data = res.data;
        this.controls['company_id'].patchValue(data.company_id)
        this.controls['calendar_name'].patchValue(data.calendar_name)
        this.controls['description'].patchValue(data.description)
        const holidayCalendarDetails = data.holidayCalendarDetails
        if (holidayCalendarDetails.length > 0) {
          this.getHolidayDetialsArray.clear()
          for (let index = 0; index < holidayCalendarDetails.length; index++) {
            const element = holidayCalendarDetails[index];
            this.getHolidayDetialsArray.push(this.newHolidayDetail())

            this.getHolidayDetialsArray.at(index).get('holiday_calendar_detail_id')?.patchValue(element.holiday_calendar_detail_id)
            this.getHolidayDetialsArray.at(index).get('holiday_name')?.patchValue(element.holiday_name)
            let formattedDate = this.datePipe.transform(element.holiday_date, 'yyyy-MM-dd')
            this.getHolidayDetialsArray.at(index).get('holiday_date')?.patchValue(formattedDate)
            this.getHolidayDetialsArray.at(index).get('description')?.patchValue(element.description)
          }
        }
      }
    })
  }
  deleteHolidayCalendarDetails(i: number) {
    if (this.getHolidayDetialsArray.at(i).value.holiday_calendar_detail_id) {
      this._adminService.deleteHolidayCalendarDetails(this.getHolidayDetialsArray.at(i).value.holiday_calendar_detail_id).subscribe({
        next: (res: any) => {
          this.getHolidayDetialsArray.removeAt(i);
        },
        error: (err: any) => {
          if (err.error.status == 422) {
            alert(err.message)
          } else {
            alert('Internal Server Error')
          }
        }
      })
    } else {
      this.getHolidayDetialsArray.removeAt(i);
    }
  }
}
