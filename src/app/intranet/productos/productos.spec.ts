import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { Productos } from './productos';

describe('Productos', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Productos],
      providers: [provideHttpClient()],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Productos);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
