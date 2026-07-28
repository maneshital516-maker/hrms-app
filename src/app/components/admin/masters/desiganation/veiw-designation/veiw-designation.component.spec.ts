import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VeiwDesignationComponent } from './veiw-designation.component';

describe('VeiwDesignationComponent', () => {
  let component: VeiwDesignationComponent;
  let fixture: ComponentFixture<VeiwDesignationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VeiwDesignationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VeiwDesignationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
