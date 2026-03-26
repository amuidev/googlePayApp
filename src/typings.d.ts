// Google Pay Web Push Provisioning API v1.6 Type Definitions
// @see https://developers.google.com/pay/issuers/apis/push-provisioning/web

interface GooglePayAppOptions {
  // Required
  integratorId: string;
  tokenSetting: number;  // 1 = requested, 0 = not requested
  cardSetting: number;   // 1 = requested, 0 = not requested
  onSessionCreated: (payload: OnSessionCreatedPayload) => void;

  // Optional
  cardExtraOptions?: {
    virtualCardsSetting?: number; // 1 = enroll, 0 = don't enroll
  };
  isTestEnvironment?: boolean;
  clientSessionId?: string;
  hl?: string;
  contentHeight?: number;
  contentWidth?: number;
  onReady?: (payload: any) => void;
  onSuccess?: (payload: OnSuccessPayload) => void;
  onFailure?: (payload: OnFailurePayload) => void;
  onFinish?: (payload: any) => void;
  onCancel?: () => void;
}

interface OnSessionCreatedPayload {
  clientSessionId: string;
  serverSessionId: string;
  tokenSetting: number;
  cardSetting: number;
  publicDeviceId?: string;
  publicWalletId?: string;
}

interface OnSuccessPayload {
  tokenResult: string;  // '1' = completed, '0' = not completed
  cardResult: string;   // '1' = completed, '0' = not completed
  cardExtraDetails?: {
    virtualCardsResult?: string;
  };
  debugInfo?: {
    nonFatalErrors: Array<{ errorCode: string }>;
  };
}

interface OnFailurePayload {
  errors: Array<{ errorCode: string }>;
}

interface UserAddress {
  name: string;
  addressLines: string[];
  localityName: string;
  administrativeAreaName: string;
  postalCodeNumber: string;
  countryCode: string;  // ISO 3166-1 alpha-2 (e.g., 'US')
  phone: string;
}

interface TokenCredentials {
  cardNetwork: string;
  tokenServiceProvider: string;
  opaquePaymentCard: Uint8Array;
}

interface CardCredentials {
  googleOpaquePaymentCard: Uint8Array;
}

interface PaymentCredentials {
  displayName: string;
  lastDigits: string;
  userAddress: UserAddress;
  tokenCredentials?: TokenCredentials;
  cardCredentials?: CardCredentials;
}

interface GooglePayPushProvisioning {
  openAppWindow(options: GooglePayAppOptions): void;
  closeAppWindow(): void;
  pushPaymentCredentials(credentials: PaymentCredentials): void;
}

interface Window {
  googlepay: GooglePayPushProvisioning;
}
