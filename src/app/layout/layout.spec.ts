import { TestBed } from '@angular/core/testing';
import { Layout } from './layout';

describe('Layout', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Layout],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Layout);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
