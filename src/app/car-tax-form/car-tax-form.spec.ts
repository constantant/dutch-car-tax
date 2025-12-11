import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarTaxForm } from './car-tax-form';

describe('CarTaxForm', () => {
  let component: CarTaxForm;
  let fixture: ComponentFixture<CarTaxForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarTaxForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarTaxForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
