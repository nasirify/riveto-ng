import { Locale } from '@/consts';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  readonly FA = inject(Locale)
}
