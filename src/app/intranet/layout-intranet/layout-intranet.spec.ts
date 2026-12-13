import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LayoutIntranet } from './layout-intranet';

describe('LayoutIntranet', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LayoutIntranet],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(LayoutIntranet);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
