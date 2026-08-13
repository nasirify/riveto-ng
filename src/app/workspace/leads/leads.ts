import { Locale } from '@/consts';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-leads',
  imports: [],
  templateUrl: './leads.html',
  styleUrl: './leads.css',
})
export class Leads {
  readonly FA = inject(Locale)
}
