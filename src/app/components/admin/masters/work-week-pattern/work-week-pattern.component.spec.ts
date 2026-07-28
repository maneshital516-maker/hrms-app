import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkWeekPatternComponent } from './work-week-pattern.component';

describe('WorkWeekPatternComponent', () => {
  let component: WorkWeekPatternComponent;
  let fixture: ComponentFixture<WorkWeekPatternComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WorkWeekPatternComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WorkWeekPatternComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
