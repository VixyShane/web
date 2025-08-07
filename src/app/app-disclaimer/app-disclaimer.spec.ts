import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppDisclaimer } from './app-disclaimer';

describe('AppDisclaimer', () => {
  let component: AppDisclaimer;
  let fixture: ComponentFixture<AppDisclaimer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppDisclaimer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppDisclaimer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
