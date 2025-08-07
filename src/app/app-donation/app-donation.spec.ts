import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppDonation } from './app-donation';

describe('AppDonation', () => {
  let component: AppDonation;
  let fixture: ComponentFixture<AppDonation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppDonation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppDonation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
