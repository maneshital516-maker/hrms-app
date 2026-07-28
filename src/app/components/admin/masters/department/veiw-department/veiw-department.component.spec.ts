import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VeiwDepartmentComponent } from './veiw-department.component';

describe('VeiwDepartmentComponent', () => {
  let component: VeiwDepartmentComponent;
  let fixture: ComponentFixture<VeiwDepartmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VeiwDepartmentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VeiwDepartmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
