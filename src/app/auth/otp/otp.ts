import { Locale } from "@/consts";
import { AppStateService } from "@/core/state/app-state.service";
import { UserStateService } from "@/core/state/user-state.service";
import { Component, inject, signal } from "@angular/core";
import { form, FormField, maxLength, minLength, pattern, required, submit } from "@angular/forms/signals";
import { Router } from "@angular/router";
import { LucideLoaderCircle } from "@lucide/angular";

@Component({
  selector: 'otp-component',
  templateUrl: './otp.html',
  imports: [FormField, LucideLoaderCircle],
})

export class OtpFormComponent {
  readonly FA = inject(Locale)
  private readonly router = inject(Router);
  private readonly model = signal({ otp: '' });
  protected readonly userState = inject(UserStateService);
  protected readonly appState = inject(AppStateService);

  protected readonly otpForm = form(this.model, schemaPath => {
    required(schemaPath.otp, { message: this.FA.auth.zod.otpDigits });
    minLength(schemaPath.otp, 4, { message: this.FA.auth.zod.otpDigits });
    maxLength(schemaPath.otp, 4, { message: this.FA.auth.zod.otpDigits });
    pattern(schemaPath.otp, /^[0-9]+$/, { message: this.FA.auth.zod.onlyEnglishNumber });
  });

  protected changeNumberHandler() {
    this.userState.clearUser()
    this.router.navigate(['/auth/login']);
  }

  protected async onSubmit(event: Event): Promise<void> {
    event.preventDefault();
    this.appState.setLoading(true)

    await submit(this.otpForm, async submitted => {
      await new Promise(resolve => setTimeout(resolve, 3000));

      console.log(submitted().value());
      this.router.navigate(['/auth/register']);
      this.appState.setLoading(false)
    });
  }
}
