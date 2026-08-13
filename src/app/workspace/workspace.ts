import { Locale } from '@/consts';
import { Component, inject } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { LucideHouse, LucideLayoutGrid, LucideLogOut, LucideUser, LucideUsers } from '@lucide/angular';

@Component({
  selector: 'app-workspace',
  imports: [RouterModule, RouterOutlet, LucideLogOut, LucideHouse, LucideUsers, LucideUser, LucideLayoutGrid],
  templateUrl: './workspace.html',
})
export class WorkspaceComponent {
  readonly FA = inject(Locale)
}
