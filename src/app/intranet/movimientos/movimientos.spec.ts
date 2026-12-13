import { TestBed } from '@angular/core/testing';
import { Movimientos } from './movimientos';

describe('Movimientos', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Movimientos],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Movimientos);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
