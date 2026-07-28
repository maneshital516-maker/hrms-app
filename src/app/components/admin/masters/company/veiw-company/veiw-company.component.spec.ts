import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VeiwCompanyComponent } from './veiw-company.component';

describe('VeiwCompanyComponent', () => {
  let component: VeiwCompanyComponent;
  let fixture: ComponentFixture<VeiwCompanyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VeiwCompanyComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(VeiwCompanyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
