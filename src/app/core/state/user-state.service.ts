import { Injectable, signal } from '@angular/core';

export interface User {
  id?: string;
  phone: string;
  firstName?: string;
  lastName?: string;
  profileImage?: string;
}

@Injectable({
  providedIn: 'root',
})

export class UserStateService {
  readonly user = signal<User | null>(null);
  readonly isAuthenticated = signal(false);

  setUser(user: User): void {
    this.user.set(user);
    this.isAuthenticated.set(true);
  }

  clearUser(): void {
    this.user.set(null);
    this.isAuthenticated.set(false);
  }
}