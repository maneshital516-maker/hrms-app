import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddUpdateHolidayCalendarComponent } from './add-update-holiday-calendar.component';

describe('AddUpdateHolidayCalendarComponent', () => {
  let component: AddUpdateHolidayCalendarComponent;
  let fixture: ComponentFixture<AddUpdateHolidayCalendarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddUpdateHolidayCalendarComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddUpdateHolidayCalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
