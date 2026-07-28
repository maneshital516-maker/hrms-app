import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DesiganationComponent } from './desiganation.component';

describe('DesiganationComponent', () => {
  let component: DesiganationComponent;
  let fixture: ComponentFixture<DesiganationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DesiganationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DesiganationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
