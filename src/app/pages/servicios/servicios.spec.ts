import { TestBed } from '@angular/core/testing';
import { Servicios } from './servicios';

describe('Servicios', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Servicios],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Servicios);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
