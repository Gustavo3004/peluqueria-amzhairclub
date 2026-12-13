import { TestBed } from '@angular/core/testing';
import { Contacto } from './contacto';

describe('Contacto', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contacto],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Contacto);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
