import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CompanyComponent } from './components/admin/masters/company/company.component';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MatSlideToggleModule } from '@angular/material/slide-toggle'
import { VeiwDepartmentComponent } from './components/admin/masters/department/veiw-department/veiw-department.component';
import { AddUpdateDepartmentComponent } from './components/admin/masters/department/add-update-department/add-update-department.component';
import { AddUpdadteDesignationComponent } from './components/admin/masters/desiganation/add-updadte-designation/add-updadte-designation.component';
import { DesiganationComponent } from './components/admin/masters/desiganation/desiganation.component';
import { VeiwDesignationComponent } from './components/admin/masters/desiganation/veiw-designation/veiw-designation.component';
import { ShiftComponent } from './components/admin/masters/shift/shift.component';
import { AddUpdateShiftComponent } from './components/admin/masters/shift/add-update-shift/add-update-shift.component';
import { VeiwShiftComponent } from './components/admin/masters/shift/veiw-shift/veiw-shift.component';
import { RouterModule } from '@angular/router';
import { VeiwCompanyComponent } from './components/admin/masters/company/veiw-company/veiw-company.component';
import { AddUpdateCompanyComponent } from './components/admin/masters/company/add-update-company/add-update-company.component';
import { DepartmentComponent } from './components/admin/masters/department/department.component';
import { WorkWeekPatternComponent } from './components/admin/masters/work-week-pattern/work-week-pattern.component';
import { AddUpdateWorkWeekPatternComponent } from './components/admin/masters/work-week-pattern/add-update-work-week-pattern/add-update-work-week-pattern.component';
import { AdminSidebarComponent } from './sidebar/admin-sidebar/admin-sidebar.component';
import { EmployeeSidebarComponent } from './sidebar/employee-sidebar/employee-sidebar.component';
import { VeiwWorkWeekPatternComponent } from './components/admin/masters/work-week-pattern/veiw-work-week-pattern/veiw-work-week-pattern.component';
import { LoginComponent } from './components/auth/login/login.component';
import { UserComponent } from './components/admin/user/user.component';
import { AddUpdateUserComponent } from './components/admin/user/add-update-user/add-update-user.component';
import { VeiwUserComponent } from './components/admin/user/veiw-user/veiw-user.component';
import { HolidayCalendarComponent } from './components/admin/masters/holiday-calendar/holiday-calendar.component';
import { AddUpdateHolidayCalendarComponent } from './components/admin/masters/holiday-calendar/add-update-holiday-calendar/add-update-holiday-calendar.component';
import { VeiwHolidayCalendarComponent } from './components/admin/masters/holiday-calendar/veiw-holiday-calendar/veiw-holiday-calendar.component';
import { DatePipe } from '@angular/common';
@NgModule({
  declarations: [
    AppComponent,
    CompanyComponent,
    DepartmentComponent,
    AddUpdateDepartmentComponent,
    AddUpdadteDesignationComponent,
    VeiwDepartmentComponent,
    AddUpdadteDesignationComponent,
    DesiganationComponent,
    VeiwDesignationComponent,
    ShiftComponent,
    AddUpdateShiftComponent,
    VeiwShiftComponent,
    VeiwCompanyComponent,
    AddUpdateCompanyComponent,
    UserComponent,
    AddUpdateUserComponent,
    VeiwUserComponent,
    WorkWeekPatternComponent,
    AddUpdateWorkWeekPatternComponent,
    VeiwCompanyComponent,
    AdminSidebarComponent,
    EmployeeSidebarComponent,
    VeiwWorkWeekPatternComponent,
    LoginComponent,
    HolidayCalendarComponent,
    AddUpdateHolidayCalendarComponent,
    VeiwHolidayCalendarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    MatSlideToggleModule,
    RouterModule,
    
  ],
  providers: [
    provideAnimationsAsync(),
    DatePipe
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }