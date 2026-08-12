import { Component, inject } from "@angular/core";
import { Locale } from "../consts";
import { RouterModule } from "@angular/router";

@Component({
  selector: 'landing-component',
  templateUrl: 'landing.html',
  imports: [RouterModule],
})

export class LandingComponent {
  readonly FA = inject(Locale)
}