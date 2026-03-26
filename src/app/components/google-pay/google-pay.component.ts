import { Component, EventEmitter, Input, Output, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GooglePayService, GooglePayConfig, PushProvisioningEvent } from '../../services/google-pay.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-google-pay',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './google-pay.component.html',
  styleUrls: ['./google-pay.component.css']
})
export class GooglePayComponent implements OnDestroy {

  @Input() config!: GooglePayConfig;
  @Output() paymentEvent = new EventEmitter<PushProvisioningEvent>();

  status: 'idle' | 'loading' | 'success' | 'error' = 'idle';
  private subscription?: Subscription;

  constructor(private googlePayService: GooglePayService) {}

  openGooglePay(): void {
    this.status = 'loading';

    this.subscription?.unsubscribe();
    this.subscription = this.googlePayService.events$.subscribe((event) => {
      this.paymentEvent.emit(event);

      if (event.type === 'success') {
        this.status = 'success';
      } else if (event.type === 'failure') {
        this.status = 'error';
      } else if (event.type === 'cancel') {
        this.status = 'idle';
      } else if (event.type === 'finish') {
        this.status = this.status === 'success' ? 'success' : 'idle';
        this.subscription?.unsubscribe();
      }
    });

    this.googlePayService.openGooglePay(this.config);
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}