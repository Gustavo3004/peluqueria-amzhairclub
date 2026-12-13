import { TestBed } from '@angular/core/testing';
import { ReservasAdmin } from './reservas-admin';

describe('ReservasAdmin', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservasAdmin],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ReservasAdmin);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
