import { Injectable, signal } from '@angular/core';

export type NotificationType = 'error' | 'success' | 'info';

export interface AppNotification {
  message: string;
  type: NotificationType;
}

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private readonly notificationState = signal<AppNotification | null>(null);
  private clearTimer: ReturnType<typeof setTimeout> | null = null;

  readonly notification = this.notificationState.asReadonly();

  showError(message: string): void {
    this.show({ message, type: 'error' }, 6000);
  }

  showSuccess(message: string): void {
    this.show({ message, type: 'success' }, 4000);
  }

  showInfo(message: string): void {
    this.show({ message, type: 'info' }, 4000);
  }

  clear(): void {
    if (this.clearTimer) {
      clearTimeout(this.clearTimer);
      this.clearTimer = null;
    }
    this.notificationState.set(null);
  }

  private show(notification: AppNotification, durationMs: number): void {
    if (this.clearTimer) {
      clearTimeout(this.clearTimer);
    }

    this.notificationState.set(notification);
    this.clearTimer = setTimeout(() => {
      this.notificationState.set(null);
      this.clearTimer = null;
    }, durationMs);
  }
}
