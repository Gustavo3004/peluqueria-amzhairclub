import { TestBed } from '@angular/core/testing';
import { Nosotros } from './nosotros';

describe('Nosotros', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nosotros],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Nosotros);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
