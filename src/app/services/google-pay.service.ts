import { Injectable, NgZone } from '@angular/core';
import { Subject } from 'rxjs';

export interface PushProvisioningEvent {
  type: 'sessionCreated' | 'ready' | 'success' | 'failure' | 'finish' | 'cancel';
  data?: any;
}

export interface GooglePayConfig {
  integratorId: string;
  tokenSetting: number;
  cardSetting: number;
  isTestEnvironment: boolean;
  clientSessionId?: string;
  hl?: string;
  cardExtraOptions?: { virtualCardsSetting?: number };
  // Card display info for PaymentCredentials
  displayName?: string;
  lastDigits?: string;
  userAddress?: UserAddress;
  cardNetwork?: string;
  tokenServiceProvider?: string;
}

@Injectable({
  providedIn: 'root'
})
export class GooglePayService {

  private events = new Subject<PushProvisioningEvent>();
  events$ = this.events.asObservable();

  constructor(private ngZone: NgZone) {}

  openGooglePay(config: GooglePayConfig): void {
    const sessionId = config.clientSessionId || 'session-' + Date.now();

    const appOptions: GooglePayAppOptions = {
      integratorId: config.integratorId,
      tokenSetting: config.tokenSetting,   // number: 1 or 0
      cardSetting: config.cardSetting,     // number: 1 or 0
      isTestEnvironment: config.isTestEnvironment,
      clientSessionId: sessionId,
      hl: config.hl || 'en-US',
      cardExtraOptions: config.cardExtraOptions,

      onReady: () => {
        this.ngZone.run(() => {
          console.log('Google Pay window is ready');
          this.events.next({ type: 'ready' });
        });
      },

      onSessionCreated: (payload: OnSessionCreatedPayload) => {
        this.ngZone.run(() => {
          console.log('Session created:', payload);
          this.events.next({ type: 'sessionCreated', data: payload });

          // Build PaymentCredentials per the docs.
          // In production, you must fetch classicOPC and googleOPC
          // from your issuer backend using payload.publicDeviceId,
          // payload.publicWalletId, and payload.serverSessionId.
          const paymentCredentials: any = {
            displayName: config.displayName || 'My Card',
            lastDigits: config.lastDigits || '1234',
            userAddress: config.userAddress || {
              name: 'Cardholder Name',
              addressLines: ['123 Main Street'],
              localityName: 'City',
              administrativeAreaName: 'State',
              postalCodeNumber: '10001',
              countryCode: 'US',
              phone: '555-555-5555'
            },
          };

          // Add tokenCredentials if tokenization was confirmed
          if (payload.tokenSetting === 1) {
            // TODO: Replace with real OPC from your issuer backend
            // classicOpcBase64Bytes = fetchClassicOpcFromBackend(
            //   payload.publicDeviceId, payload.publicWalletId
            // );
            paymentCredentials.tokenCredentials = {
              cardNetwork: config.cardNetwork || 'CARD_NETWORK_VISA',
              tokenServiceProvider: config.tokenServiceProvider || 'TOKEN_PROVIDER_VISA',
              opaquePaymentCard: new Uint8Array(0) // Replace with real OPC
            };
          }

          // Add cardCredentials if FPAN save was confirmed
          if (payload.cardSetting === 1) {
            // TODO: Replace with real Google OPC from your issuer backend
            // googleOpcBase64Bytes = fetchGoogleOpcFromBackend(
            //   payload.serverSessionId
            // );
            paymentCredentials.cardCredentials = {
              googleOpaquePaymentCard: new Uint8Array(0) // Replace with real Google OPC
            };
          }

          // Push credentials to Google
          window.googlepay.pushPaymentCredentials(paymentCredentials);
        });
      },

      onSuccess: (payload: OnSuccessPayload) => {
        this.ngZone.run(() => {
          console.log('Push provisioning success:', payload);
          this.events.next({ type: 'success', data: payload });
        });
      },

      onFailure: (payload: OnFailurePayload) => {
        this.ngZone.run(() => {
          console.error('Push provisioning failure:', payload);
          this.events.next({ type: 'failure', data: payload });
        });
      },

      onFinish: (payload: any) => {
        this.ngZone.run(() => {
          console.log('Push provisioning finished:', payload);
          this.events.next({ type: 'finish', data: payload });
        });
      },

      onCancel: () => {
        this.ngZone.run(() => {
          console.log('Push provisioning cancelled');
          this.events.next({ type: 'cancel' });
        });
      }
    };

    window.googlepay.openAppWindow(appOptions);
  }

  closeGooglePay(): void {
    window.googlepay.closeAppWindow();
  }
}