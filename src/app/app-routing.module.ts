import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CompanyComponent } from './components/admin/masters/company/company.component';
import { AddUpdateDepartmentComponent } from './components/admin/masters/department/add-update-department/add-update-department.component';
import { VeiwDepartmentComponent } from './components/admin/masters/department/veiw-department/veiw-department.component';
import { DesiganationComponent } from './components/admin/masters/desiganation/desiganation.component';
import { AddUpdadteDesignationComponent } from './components/admin/masters/desiganation/add-updadte-designation/add-updadte-designation.component';
import { VeiwDesignationComponent } from './components/admin/masters/desiganation/veiw-designation/veiw-designation.component';
import { ShiftComponent } from './components/admin/masters/shift/shift.component';
import { AddUpdateShiftComponent } from './components/admin/masters/shift/add-update-shift/add-update-shift.component';
import { VeiwShiftComponent } from './components/admin/masters/shift/veiw-shift/veiw-shift.component';
import { VeiwCompanyComponent } from './components/admin/masters/company/veiw-company/veiw-company.component';
import { AddUpdateCompanyComponent } from './components/admin/masters/company/add-update-company/add-update-company.component';
import { DepartmentComponent } from './components/admin/masters/department/department.component';
import { WorkWeekPatternComponent } from './components/admin/masters/work-week-pattern/work-week-pattern.component';
import { AddUpdateWorkWeekPatternComponent } from './components/admin/masters/work-week-pattern/add-update-work-week-pattern/add-update-work-week-pattern.component';
import { VeiwWorkWeekPatternComponent } from './components/admin/masters/work-week-pattern/veiw-work-week-pattern/veiw-work-week-pattern.component';
import { LoginComponent } from './components/auth/login/login.component';
import { AdminDashboardComponent } from './components/admin/admin-dashboard/admin-dashboard.component';
import { UserComponent } from './components/admin/user/user.component';
import { AddUpdateUserComponent } from './components/admin/user/add-update-user/add-update-user.component';
import { VeiwUserComponent } from './components/admin/user/veiw-user/veiw-user.component';
import { EmployeeComponent } from './components/admin/employee/employee.component';
import { AddUpdateEmployeeComponent } from './components/admin/employee/add-update-employee/add-update-employee.component';
import { HolidayCalendarComponent } from './components/admin/masters/holiday-calendar/holiday-calendar.component';
import { AddUpdateHolidayCalendarComponent } from './components/admin/masters/holiday-calendar/add-update-holiday-calendar/add-update-holiday-calendar.component';
import { VeiwHolidayCalendarComponent } from './components/admin/masters/holiday-calendar/veiw-holiday-calendar/veiw-holiday-calendar.component';
const routes: Routes = [
  {
    path: '',
    component: LoginComponent
  },
  {
    path: 'admin-dashboard',
    component: AdminDashboardComponent,
  },
  // company
  {
    path: 'company',
    component: CompanyComponent
  },
  {
    path: 'add-company',
    component: AddUpdateCompanyComponent
  },
  {
    path: 'update-company/:id',
    component: AddUpdateCompanyComponent
  },
  {
    path: 'Veiw-company/:id',
    component: VeiwCompanyComponent
  },
  //  department 
  {
    path: 'department',
    component: DepartmentComponent
  },
  {
    path: 'add-department',
    component: AddUpdateDepartmentComponent
  },
  {
    path: 'update-department/:id',
    component: AddUpdateDepartmentComponent
  },
  {
    path: 'veiw-department/:id',
    component: VeiwDepartmentComponent
  },
  // designation
  {
    path: 'designation',
    component: DesiganationComponent
  },
  {
    path: 'add-designation',
    component: AddUpdadteDesignationComponent
  },
  {
    path: 'update-designation/:id',
    component: AddUpdadteDesignationComponent
  },
  {
    path: 'veiw-designation/:id',
    component: VeiwDesignationComponent
  },

  // shift
  {
    path: 'shift',
    component: ShiftComponent
  },
  {
    path: 'add-shift',
    component: AddUpdateShiftComponent
  },
  {
    path: 'update-shift/:id',
    component: AddUpdateShiftComponent
  },
  {
    path: 'veiw-shift/:id',
    component: VeiwShiftComponent
  },

  // work-week-pattern
  {
    path: 'work-week-pattern',
    component: WorkWeekPatternComponent
  },
  {
    path: 'add-work-week-pattern',
    component: AddUpdateWorkWeekPatternComponent
  },
  {
    path: 'update-work-week-pattern/:id',
    component: AddUpdateWorkWeekPatternComponent
  },
  {
    path: 'veiw-work-week-pattern/:id',
    component: VeiwWorkWeekPatternComponent
  },
  // holiday-calendar
  {
    path: 'holiday-calendar',
    component: HolidayCalendarComponent
  },
  {
    path: 'add-holiday-calendar',
    component: AddUpdateHolidayCalendarComponent
  },
  {
    path: 'update-holiday-calendar/:id',
    component: AddUpdateHolidayCalendarComponent
  },
  {
    path: 'view-holiday-calendar/:id',
    component: VeiwHolidayCalendarComponent
  },

  // user
  {
    path: 'user',
    component: UserComponent
  },
  {
    path: 'add-user',
    component: AddUpdateUserComponent
  },
  {
    path: 'update-user/:id',
    component: AddUpdateUserComponent
  },
  {
    path: 'veiw-user/:id',
    component: VeiwUserComponent
  },
  {
    path: 'user-login',
    component: LoginComponent
  },

  // employee
  {
    path: 'employee',
    component: EmployeeComponent
  },
  {
    path: 'add-employee',
    component: AddUpdateEmployeeComponent
  },
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
