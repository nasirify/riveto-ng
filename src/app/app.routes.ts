import { Routes } from "@angular/router";
import { LandingComponent } from "./landing/landing";
import { AuthComponent } from "./auth/auth";
import { AUTH_ROUTES } from "./auth/auth.routes";

export const routes: Routes = [
  {
    path: '',
    component: LandingComponent
  },
  {
    path: 'auth',
    component: AuthComponent,
    children: [
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
      },
      ...AUTH_ROUTES,
    ],
  },
];
