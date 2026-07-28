import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VeiwHolidayCalendarComponent } from './veiw-holiday-calendar.component';

describe('VeiwHolidayCalendarComponent', () => {
  let component: VeiwHolidayCalendarComponent;
  let fixture: ComponentFixture<VeiwHolidayCalendarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VeiwHolidayCalendarComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VeiwHolidayCalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
