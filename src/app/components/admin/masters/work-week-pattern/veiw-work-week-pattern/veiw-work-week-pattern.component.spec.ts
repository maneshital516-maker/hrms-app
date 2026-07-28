import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VeiwWorkWeekPatternComponent } from './veiw-work-week-pattern.component';

describe('VeiwWorkWeekPatternComponent', () => {
  let component: VeiwWorkWeekPatternComponent;
  let fixture: ComponentFixture<VeiwWorkWeekPatternComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VeiwWorkWeekPatternComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VeiwWorkWeekPatternComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
