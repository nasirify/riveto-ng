import { Locale } from '@/consts';
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LucideSettings } from '@lucide/angular';

@Component({
  selector: 'app-dashboard',
  imports: [LucideSettings, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  readonly FA = inject(Locale)
}
