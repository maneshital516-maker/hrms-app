import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddUpdadteDesignationComponent } from './add-updadte-designation.component';

describe('AddUpdadteDesignationComponent', () => {
  let component: AddUpdadteDesignationComponent;
  let fixture: ComponentFixture<AddUpdadteDesignationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddUpdadteDesignationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddUpdadteDesignationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
