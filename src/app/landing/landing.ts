import { Component, inject } from "@angular/core";
import { Locale } from "../consts";
import { RouterModule } from "@angular/router";
import { LucideUser } from "@lucide/angular";

@Component({
  selector: 'landing-component',
  templateUrl: 'landing.html',
  imports: [RouterModule, LucideUser],
})

export class LandingComponent {
  readonly FA = inject(Locale)
}