import {AfterViewInit, Component, EventEmitter, Input, Output} from '@angular/core';
import {AppConfigService} from '../image-gallery/app-config.service';
import {ImageService} from '../image-gallery/image.service';
import {PaymentData} from '../image-gallery/babe-data.model';

declare var paypal: any;

@Component({
  selector: 'app-donation',
  imports: [],
  templateUrl: './app-donation.html',
  styleUrl: './app-donation.css'
})
export class DonationComponent implements AfterViewInit {
  @Input() donationAmount: number | null = 5;
  @Output() payed = new EventEmitter();

  constructor(
    private config: AppConfigService,
    private imageService: ImageService
  ) {}


  ngAfterViewInit() {
    paypal.Buttons({
      style: {
        shape: 'rect',
        color: 'silver',
        layout: 'vertical',
        label: 'donate',
      },
      createOrder: (data: any, actions: any) => {
        const donation = this.donationAmount || 5
        return actions.order.create({
          purchase_units: [{
            description: `Donation for ${this.config.owner}`,
            amount: {
              value: donation.toFixed(2),
              currency_code: "EUR",
              breakdown: {
                item_total: {
                  currency_code: "EUR",
                  value: donation.toFixed(2)
                }
              }
            },
            items: [{
              name: "Donation",
              unit_amount: {
                currency_code: "EUR",
                value: donation.toFixed(2)
              },
              quantity: "1",
              category: "DONATION"
            }]
          }]
        })
      },
      onApprove: (data: any, actions: any) => {
        return actions.order.capture().then((details: any) => {
          console.log("onAprove " + details);
          this.imageService.onPayed({
            orderId: details.id,
            payerId: details.payer.payer_id,
            amount: details.purchase_units[0].amount.value,
            currency: details.purchase_units[0].amount.currency_code
          }).subscribe(res => {  if (res) {
            alert("🎉 Thank you for your donation! \n Your support means a lot. All content is now unlocked");
            this.payed.emit();
          }});
      })
    }}).render('#paypal-button-container');
  }
}
