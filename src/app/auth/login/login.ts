import { Locale } from "@/consts";
import { Component, inject, signal } from "@angular/core";
import { form, FormField, maxLength, minLength, pattern, required, submit } from "@angular/forms/signals";

@Component({
  selector: 'login-component',
  templateUrl: './login.html',
  imports: [FormField],
})

export class LoginFormComponent {
  readonly FA = inject(Locale)
  private readonly model = signal({ phone: '' });

  protected readonly loginForm = form(this.model, schemaPath => {
    required(schemaPath.phone, { message: this.FA.auth.zod.phoneDigits });
    minLength(schemaPath.phone, 11, { message: this.FA.auth.zod.phoneDigits });
    maxLength(schemaPath.phone, 11, { message: this.FA.auth.zod.phoneDigits });
    pattern(schemaPath.phone, /^[\d-]+$/, { message: this.FA.auth.zod.onlyEnglishNumber });
  });

  protected async onSubmit(event: Event): Promise<void> {
    event.preventDefault();

    await submit(this.loginForm, async submitted => {
      console.log(submitted().value());
    });
  }
}
