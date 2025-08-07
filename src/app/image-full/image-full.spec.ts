import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageFull } from './image-full';

describe('ImageFull', () => {
  let component: ImageFull;
  let fixture: ComponentFixture<ImageFull>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageFull]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageFull);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
