import {Component, EventEmitter, Input, Output} from '@angular/core';
import {ImageService} from '../image-gallery/image.service';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {DonationComponent} from '../app-donation/app-donation';

@Component({
  selector: 'app-disclaimer',
  imports: [
    ReactiveFormsModule,
    DonationComponent
  ],
  templateUrl: './app-disclaimer.html',
  styleUrl: './app-disclaimer.css'
})
export class AppDisclaimer {
  @Input() showDonation: boolean = false;
  @Output() closeDonation = new EventEmitter();
  @Output() payed = new EventEmitter();
  donationAmount = new FormControl(5);

  rate: number = 1.16;

  get approxUSD(): number {
    if (this.donationAmount.value !== null) {
    return Math.round(this.donationAmount.value * this.rate);
    } return 0
  }
  constructor(private imageService: ImageService,) {}

  close(){
    this.closeDonation.emit();
  }
  getImageUrl(): string {
      return this.imageService.getImageUrl("fab2.png");
  }

  onPayed() {
    this.closeDonation.emit();
    this.payed.emit()
  }
}
