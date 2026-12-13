import { TestBed } from '@angular/core/testing';
import { Reservas } from './reservas';

describe('Reservas', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reservas],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Reservas);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
