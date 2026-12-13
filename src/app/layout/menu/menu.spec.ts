import { TestBed } from '@angular/core/testing';
import { Menu } from './menu';

describe('Menu', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Menu],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Menu);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
