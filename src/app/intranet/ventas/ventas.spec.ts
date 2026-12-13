import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { Ventas } from './ventas';

describe('Ventas', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ventas],
      providers: [provideHttpClient()],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Ventas);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
