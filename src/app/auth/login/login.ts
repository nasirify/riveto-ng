import { Locale } from "@/consts";
import { AppStateService } from "@/core/state/app-state.service";
import { UserStateService } from "@/core/state/user-state.service";
import { Component, inject, signal } from "@angular/core";
import { form, FormField, maxLength, minLength, pattern, required, submit } from "@angular/forms/signals";
import { Router } from "@angular/router";
import { LucideLoaderCircle } from "@lucide/angular";
@Component({
  selector: 'login-component',
  templateUrl: 'login.html',
  imports: [FormField, LucideLoaderCircle],
})

export class LoginFormComponent {
  readonly FA = inject(Locale)
  private readonly router = inject(Router);
  private readonly model = signal({ phone: '' });
  protected readonly appState = inject(AppStateService);
  protected readonly userState = inject(UserStateService);

  protected readonly loginForm = form(this.model, schemaPath => {
    required(schemaPath.phone, { message: this.FA.auth.zod.phoneDigits });
    minLength(schemaPath.phone, 11, { message: this.FA.auth.zod.phoneDigits });
    maxLength(schemaPath.phone, 11, { message: this.FA.auth.zod.phoneDigits });
    pattern(schemaPath.phone, /^[\d-]+$/, { message: this.FA.auth.zod.onlyEnglishNumber });
  });

  protected async onSubmit(event: Event): Promise<void> {
    event.preventDefault();
    this.appState.setLoading(true)

    await submit(this.loginForm, async submitted => {
      await new Promise(resolve => setTimeout(resolve, 3000));

      console.log(submitted().value());
      this.router.navigate(['/auth/otp']);
      this.appState.setLoading(false)
      this.userState.setUser({
        phone: submitted().value().phone
      })
    });
  }
}
