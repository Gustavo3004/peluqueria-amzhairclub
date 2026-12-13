import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { Usuarios } from './usuarios';

describe('Usuarios', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Usuarios],
      providers: [provideHttpClient()],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Usuarios);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
