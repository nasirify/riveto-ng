import { Routes } from "@angular/router";
import { HomeComponent } from "./site/home/home";
import { AuthComponent } from "./auth/auth";
import { AUTH_ROUTES } from "./auth/auth.routes";
import { WORKSPACE_ROUTES } from "./workspace/workspace.routes";
import { WorkspaceComponent } from "./workspace/workspace";

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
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
  {
    path: 'workspace',
    component: WorkspaceComponent,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      ...WORKSPACE_ROUTES,
    ],
  },
];
