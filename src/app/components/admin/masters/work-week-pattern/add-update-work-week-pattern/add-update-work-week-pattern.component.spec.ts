import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddUpdateWorkWeekPatternComponent } from './add-update-work-week-pattern.component';

describe('AddUpdateWorkWeekPatternComponent', () => {
  let component: AddUpdateWorkWeekPatternComponent;
  let fixture: ComponentFixture<AddUpdateWorkWeekPatternComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddUpdateWorkWeekPatternComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddUpdateWorkWeekPatternComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
