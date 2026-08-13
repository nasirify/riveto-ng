import { Component, inject } from "@angular/core";
import { Locale } from "../../consts";
import { RouterModule } from "@angular/router";
import { LucideUser } from "@lucide/angular";

@Component({
  selector: 'home-component',
  templateUrl: 'home.html',
  imports: [RouterModule, LucideUser],
})

export class HomeComponent {
  readonly FA = inject(Locale)
}