import { Routes } from "@angular/router";
import { Dashboard } from "./dashboard/dashboard";
import { Leads } from "./leads/leads";
import { Products } from "./products/products";
import { SettingsComponent } from "./settings/settings";
import { SETTINGS_ROUTES } from "./settings/settings.routes";

export const WORKSPACE_ROUTES: Routes = [
  {
    path: "dashboard",
    component: Dashboard,
  },
  {
    path: "leads",
    component: Leads,
  },
  {
    path: "products",
    component: Products,
  },
  {
    path: 'settings',
    component: SettingsComponent,
    children: [
      {
        path: '',
        redirectTo: 'profile',
        pathMatch: 'full',
      },
      ...SETTINGS_ROUTES,
    ],
  },
]