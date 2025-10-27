import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeePageLayoutComponent } from './employee-page-layout.component';

describe('EmployeePageLayoutComponent', () => {
  let component: EmployeePageLayoutComponent;
  let fixture: ComponentFixture<EmployeePageLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeePageLayoutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeePageLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});