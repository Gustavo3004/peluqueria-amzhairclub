import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { Categorias } from './categorias';

describe('Categorias', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Categorias],
      providers: [provideHttpClient()],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Categorias);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
