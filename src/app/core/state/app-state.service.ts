import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})

export class AppStateService {
  readonly loading = signal<boolean>(false);

  setLoading(value: boolean): void {
    this.loading.set(value);
  }
}