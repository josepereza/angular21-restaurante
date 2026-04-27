import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Accion } from './accion';

describe('Accion', () => {
  let component: Accion;
  let fixture: ComponentFixture<Accion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Accion],
    }).compileComponents();

    fixture = TestBed.createComponent(Accion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
