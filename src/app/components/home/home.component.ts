import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GooglePayComponent } from '../google-pay/google-pay.component';
import { GooglePayConfig, PushProvisioningEvent } from '../../services/google-pay.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, GooglePayComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  lastEvent: PushProvisioningEvent | null = null;

  // Configure per the Google Pay Push Provisioning docs
  googlePayConfig: GooglePayConfig = {
    integratorId: 'ACMEISSUER_1',   // Your Google-assigned Merchant ID
    tokenSetting: 1,                      // 1 = request tokenization
    cardSetting: 1,                       // 1 = save FPAN to Google Account
    isTestEnvironment: true,              // true = sandbox, false = production
    hl: 'en-US',
    cardExtraOptions: {
      virtualCardsSetting: 0              // 0 = no virtual cards enrollment
    },
    // Card display info
    displayName: 'My Visa Card',
    lastDigits: '1234',
    cardNetwork: 'CARD_NETWORK_VISA',
    tokenServiceProvider: 'TOKEN_PROVIDER_VISA',
    userAddress: {
      name: 'Cardholder Name',
      addressLines: ['123 Main Street'],
      localityName: 'New York',
      administrativeAreaName: 'NY',
      postalCodeNumber: '10001',
      countryCode: 'US',
      phone: '555-555-5555'
    }
  };

  onPaymentEvent(event: PushProvisioningEvent): void {
    this.lastEvent = event;
    console.log('Payment event:', event);
  }
}