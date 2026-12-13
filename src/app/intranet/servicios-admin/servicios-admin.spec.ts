import { TestBed } from '@angular/core/testing';
import { ServiciosAdmin } from './servicios-admin';

describe('ServiciosAdmin', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiciosAdmin],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ServiciosAdmin);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
