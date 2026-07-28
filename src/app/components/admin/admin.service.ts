import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  baseUrl: any = environment.baseUrl
  constructor(private http: HttpClient) { }
  // create company
  createCompany(data: any): Observable<any> {
    return this.http.post(this.baseUrl + 'company', data)
  }
  //  get all companies
  getAllCompanies(page: any, perPage: any, user_id: any, key: string): Observable<any> {
    let params: any = {
      page: page,
      perPage: perPage,
      user_id: user_id,
    };
    if (key && key.trim() !== '') {
      params.key = key;
    }
    return this.http.get(this.baseUrl + 'company', {
      params: params
    })
  }
  // check company activity 
  getActiveCompanies(): Observable<any> {
    return this.http.get(this.baseUrl + 'company/active')
  }
  //  get specific company using company_id
  getCompanyById(id: any): Observable<any> {
    return this.http.get(this.baseUrl + 'company/' + id)
  }
  // update the company details
  updateCompany(id: any, data: any): Observable<any> {
    return this.http.put(this.baseUrl + 'company/' + id, data)
  }
  // delete the company
  deleteCompany(id: any): Observable<any> {
    return this.http.delete(this.baseUrl + 'company/' + id)
  }
  // change status
  onCompanyStatusChange(id: any, status: any): Observable<any> {
    let params = {
      status: status
    }
    return this.http.patch(this.baseUrl + 'company/' + id, params, {
      params: params
    })
  }
  // department
  // create department
  createDepartment(data: any): Observable<any> {
    return this.http.post(this.baseUrl + 'department/', data)
  }
  // check department activity
  getActiveDepartment(): Observable<any> {
    return this.http.get(this.baseUrl + 'department/active')
  }

  // get all department list
  getAllDepartmentList(): Observable<any> {
    return this.http.get(this.baseUrl + 'department')
  }
  //  get specific record of department
  getDepartmentById(id: any): Observable<any> {
    return this.http.get(this.baseUrl + 'department/' + id)
  }
  // Update the department Record
  updateDepartment(id: any, data: any): Observable<any> {
    return this.http.put(this.baseUrl + 'department/' + id, data)
  }
  //  delete the department
  deleteDepartment(id: any): Observable<any> {
    return this.http.delete(this.baseUrl + 'department/' + id)
  }
  // change department status
  onDepartmentChangeStatus(id: any, status: any): Observable<any> {
    let params = {
      status: status
    }
    return this.http.patch(this.baseUrl + 'department/' + id, params, {
      params: params
    })
  }

  // designation
  //create designation
  createDesignation(data: any): Observable<any> {
    return this.http.post(this.baseUrl + 'designation', data)
  }
  //get all designation records 
  getAllDesignationList(): Observable<any> {
    return this.http.get(this.baseUrl + 'designation')
  }
  //get specific designation
  getDesignationById(id: any): Observable<any> {
    return this.http.get(this.baseUrl + 'designation/' + id)
  }
  //update 
  updateDesignation(id: any, data: any): Observable<any> {
    return this.http.put(this.baseUrl + 'designation/' + id, data)
  }
  // delete
  deleteDesignation(id: any): Observable<any> {
    return this.http.delete(this.baseUrl + 'designation/' + id)
  }
  //change  designation status (0/1)
  onDesignationChangeStatus(id: any, status: any): Observable<any> {
    let params = {
      status: status
    }
    return this.http.patch(this.baseUrl + 'designation/' + id, params,
      {
        params: params
      }
    )
  }

  // shift
  // addshift
  addShiftType(data: any): Observable<any> {
    return this.http.post(this.baseUrl + 'shift', data)
  }
  // to get list of shifts
  getAllShiftList(): Observable<any> {
    return this.http.get(this.baseUrl + 'shift')
  }
  // to get specific record of shift
  getShiftById(id: any): Observable<any> {
    return this.http.get(this.baseUrl + 'shift/' + id)
  }
  // to update the shift
  updateShift(id: any, data: any): Observable<any> {
    return this.http.put(this.baseUrl + 'shift/' + id, data)
  }
  // to delete the shift
  deleteShift(id: any): Observable<any> {
    return this.http.delete(this.baseUrl + 'shift/' + id)
  }
  // to change the shift status
  onShiftChangeStatus(id: any, status: any): Observable<any> {
    let params = {
      status: status
    }
    return this.http.patch(this.baseUrl + 'shift/' + id, params, {
      params: params
    })
  }
  //to get the active shifts list
  getActiveShifts(): Observable<any> {
    return this.http.get(this.baseUrl + 'shift/active')
  }

  // user
  // to create the user
  createUser(data: any): Observable<any> {
    return this.http.post(this.baseUrl + 'user', data)
  }
  // to get all users
  getAllUsersList(): Observable<any> {
    return this.http.get(this.baseUrl + 'user')
  }
  // get specific record of user
  getUserById(id: any): Observable<any> {
    return this.http.get(this.baseUrl + 'user/' + id)
  }
  // to update the user
  updateUser(id: any, data: any): Observable<any> {
    return this.http.put(this.baseUrl + 'user/' + id, data)
  }
  // to delete the user
  deleteUser(id: any): Observable<any> {
    return this.http.delete(this.baseUrl + 'user/' + id)
  }
  // to change the user status
  onUserStatusChange(id: any, status: any): Observable<any> {
    let params = {
      status: status
    }
    return this.http.patch(this.baseUrl + 'user/' + id, params, {
      params: params
    })
  }
  // to get all  active users
  getAllActiveUserList(id: any, status: number): Observable<any> {
    return this.http.get(this.baseUrl + "user/active")
  }
  // user login
  userLogin(data: any): Observable<any> {
    return this.http.post(this.baseUrl + 'user/login', data)
  }

  // work-week-pattern
  // add work-week-pattern
  createWorkWeekPattern(data: any): Observable<any> {
    return this.http.post(this.baseUrl + 'work-week-pattern', data)
  }
  // to get list of work patterns
  getAllWorkWeekPatternsList(): Observable<any> {
    return this.http.get(this.baseUrl + 'work-week-pattern')
  }
  // to get specific record of work week pattern
  getWorkWeekPatternById(id: any): Observable<any> {
    return this.http.get(this.baseUrl + 'work-week-pattern/' + id)
  }
  // to update the work week pattern
  updateWorkWeekPattern(id: any, data: any): Observable<any> {
    return this.http.put(this.baseUrl + 'work-week-pattern/' + id, data)
  }
  // to delete the work week pattern
  deleteWorkWeekPattern(id: any): Observable<any> {
    return this.http.delete(this.baseUrl + 'work-week-pattern/' + id)
  }
  // to change the work week status  
  onWorkWeekPatternChangeStatus(id: any, status: any): Observable<any> {
    let params = {
      status: status
    }
    return this.http.patch(this.baseUrl + 'work-week-pattern/' + id, params, {
      params: params
    })
  }
  // to get the list of all active work patterns
  getActivatedWorkWeekPatternList(id: any, status: any) {
    return this.http.get(this.baseUrl + 'work-week-pattern/active')
  }

  // holiday-calendar
  // create holiday-calendar
  createHolidayCalendar(data: any): Observable<any> {
    return this.http.post(this.baseUrl + 'holiday-calendar', data)
  }
  // get all Holiday Calendar list
  getAllHolidayCalendarList() {
    return this.http.get(this.baseUrl + 'holiday-calendar')
  }
  // update holiday calendar
  updateHolidayCalendar(id: any, data: any): Observable<any> {
    return this.http.put(this.baseUrl + 'holiday-calendar/' + id, data)
  }
  // delete holiday calendar
  deleteHolidayCalendar(id: any): Observable<any> {
    return this.http.delete(this.baseUrl + 'holiday-calendar/' + id)
  }
  // change status holiday calendar
  onHolidayCalendarChangeStatus(id: any, status: any): Observable<any> {
    let params = {
      status: status
    }
    return this.http.patch(this.baseUrl + 'holiday-calendar/' + id, params, {
      params: params
    })
  }
  // to get specific record of holiday calendR
  getHolidayCalendarById(id: any): Observable<any> {
    return this.http.get(this.baseUrl + 'holiday-calendar/' + id)
  }
  // get all active calendars
  getActiveAllCalendarList(id: any, status: any): Observable<any> {
    return this.http.get(this.baseUrl + 'holiday-calendar/active')
  }
  // delete Holiday Calendar Details
  deleteHolidayCalendarDetails(id: any): Observable<any> {
    return this.http.delete(this.baseUrl + 'holiday-calendar/holiday-calendar-details/' + id)
  }
}
