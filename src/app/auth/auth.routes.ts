import { Routes } from "@angular/router";
import { LoginFormComponent } from "./login/login";

export const AUTH_ROUTES: Routes = [
  {
    path: "login",
    component: LoginFormComponent,
  }
]