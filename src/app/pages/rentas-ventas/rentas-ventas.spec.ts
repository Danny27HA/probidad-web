import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentasVentas } from './rentas-ventas';

describe('RentasVentas', () => {
  let component: RentasVentas;
  let fixture: ComponentFixture<RentasVentas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RentasVentas],
    }).compileComponents();

    fixture = TestBed.createComponent(RentasVentas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
