import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppVideoFullscreen } from './app-video-fullscreen';

describe('AppVideoFullscreen', () => {
  let component: AppVideoFullscreen;
  let fixture: ComponentFixture<AppVideoFullscreen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppVideoFullscreen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppVideoFullscreen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
