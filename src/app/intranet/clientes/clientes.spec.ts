import { TestBed } from '@angular/core/testing';
import { Clientes } from './clientes';

describe('Clientes', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Clientes],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Clientes);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
