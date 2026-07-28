import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VeiwShiftComponent } from './veiw-shift.component';

describe('VeiwShiftComponent', () => {
  let component: VeiwShiftComponent;
  let fixture: ComponentFixture<VeiwShiftComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VeiwShiftComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VeiwShiftComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
