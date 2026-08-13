import { Locale } from "@/consts";
import { AppStateService } from "@/core/state/app-state.service";
import { Component, inject, signal } from "@angular/core";
import { form, FormField, maxLength, minLength, pattern, required, submit } from "@angular/forms/signals";
import { Router } from "@angular/router";
import { LucideLoaderCircle } from "@lucide/angular";

@Component({
  selector: 'register-component',
  templateUrl: './register.html',
  imports: [FormField, LucideLoaderCircle],
})

export class RegisterFormComponent {
  readonly FA = inject(Locale);
  private readonly router = inject(Router);
  protected readonly appState = inject(AppStateService);
  private readonly model = signal({ firstName: '', lastName: '' });

  protected readonly registerForm = form(this.model, schemaPath => {
    required(schemaPath.firstName, { message: this.FA.auth.zod.firstNameRequired });
    minLength(schemaPath.firstName, 2, { message: this.FA.auth.zod.firstNameLength });
    maxLength(schemaPath.firstName, 50, { message: this.FA.auth.zod.firstNameLength, });
    pattern(schemaPath.firstName,
      /^[A-Za-z\u0600-\u06FF0-9]+(?:[ \u200C-][A-Za-z\u0600-\u06FF0-9]+)*$/,
      { message: this.FA.auth.zod.firstNameInvalid });

    required(schemaPath.lastName, { message: this.FA.auth.zod.lastNameRequired });
    minLength(schemaPath.lastName, 2, { message: this.FA.auth.zod.lastNameLength });
    maxLength(schemaPath.lastName, 50, { message: this.FA.auth.zod.lastNameLength });
    pattern(schemaPath.lastName,
      /^[A-Za-z\u0600-\u06FF0-9]+(?:[ \u200C-][A-Za-z\u0600-\u06FF0-9]+)*$/,
      { message: this.FA.auth.zod.lastNameInvalid });
  });

  protected async onSubmit(event: Event): Promise<void> {
    event.preventDefault();
    this.appState.setLoading(true)

    await submit(this.registerForm, async submitted => {
      await new Promise(resolve => setTimeout(resolve, 3000));

      console.log(submitted().value());
      this.router.navigate(['/workspace/dashboard']);
      this.appState.setLoading(false)
    });
  }

}