import { Routes } from "@angular/router";
import { LoginFormComponent } from "./login/login";
import { OtpFormComponent } from "./otp/otp";
import { RegisterFormComponent } from "./register/register";

export const AUTH_ROUTES: Routes = [
  {
    path: "login",
    component: LoginFormComponent,
  },
  {
    path: "otp",
    component: OtpFormComponent,
  },
  {
    path: "register",
    component: RegisterFormComponent,
  }
]