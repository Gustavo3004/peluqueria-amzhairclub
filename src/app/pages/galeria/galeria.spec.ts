import { TestBed } from '@angular/core/testing';
import { Galeria } from './galeria';

describe('Galeria', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Galeria],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Galeria);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
