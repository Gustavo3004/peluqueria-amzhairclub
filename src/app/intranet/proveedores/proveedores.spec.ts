import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { Proveedores } from './proveedores';

describe('Proveedores', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Proveedores],
      providers: [provideHttpClient()],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Proveedores);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
