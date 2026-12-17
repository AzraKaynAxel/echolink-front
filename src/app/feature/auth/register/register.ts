import { Component, signal } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../../core/services/auth';
import { Router } from '@angular/router';

export function noWitheSpaceValidator(control: AbstractControl<any>): ValidationErrors | null{
  const valueChecked = control.value || '';

  if (valueChecked.length === 0) {
    return null;
  }

  return valueChecked.trim().length === 0 ? { withespace: true } : null;
}


@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class RegisterComponent {

  protected errorMessage = signal<string>('');

  /** Tracks whether the user has attempted to submit the form. */
  protected readonly submitted = signal<boolean>(false);

  /** Controls password visibility. */
  protected readonly passwordVisible = signal<boolean>(false);

  /** Controls confirmation password visibility. */
  protected readonly confirmPasswordVisible = signal<boolean>(false);

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  /**
   *
   * @type {string}
   * @private
   *
   * (?=.) Go through all the passwords and check if there is at least one character
   *       that matches what comes after the .
   */
  private regexPassword: string = '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[A-Za-z\\d@$!%*?&]{12,}$';

  /** Defining the form, including its controls and validators */
  form = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.email
      ],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(12),
        Validators.pattern(this.regexPassword),
      ],
    }),
    confirmPassword: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(12),
        Validators.pattern(this.regexPassword)
      ],
    }),
    postalCode: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        noWitheSpaceValidator
      ]
    }),
    firstName: new FormControl('', {
      validators: [noWitheSpaceValidator]
    }),
    lastName: new FormControl('', {
      validators: [noWitheSpaceValidator]
    }),
    pseudo: new FormControl ('', {
      validators: [noWitheSpaceValidator]
    }),
  });

  sendForm(): void {
    this.submitted.set(true);
    if (this.form.valid) {
      this.authService.register(this.form.getRawValue()).subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: response => {
          console.log(response.error.message);
          this.errorMessage.set(response.error.message);
        }
      });
    } else {
      this.errorMessage.set('Veuillez remplire les champs');
    }
  }

  /** Getters for email simplify access to fields */
  get email() {
    return this.form.get('email');
  }

  /** Getters for password simplify access to fields */
  get password() {
    return this.form.get('password');
  }

  /** Getters for confirmPassword simplify access to fields */
  get confirmPassword() {
    return this.form.get('confirmPassword');
  }

  /** Getters for postalCode simplify access to fields */
  get postalCode() {
    return this.form.get('postalCode');
  }

  /** Getters for firstname simplify access to fields */
  get firstname() {
    return this.form.get('firstName');
  }

  /** Getters for lastname simplify access to fields */
  get lastname() {
    return this.form.get('lastName');
  }

  /** Getters for pseudo simplify access to fields */
  get pseudo() {
    return this.form.get('pseudo');
  }

  togglePasswordVisibility(): void {
    this.passwordVisible.update(value => !value);
  }

  toggleConfirmPasswordVisibility(): void {
    this.confirmPasswordVisible.update(value => !value);
  }

  /** Removes the message displayed when the form is submitted */
  clearErrorMessage(): void {
    this.errorMessage.set('');
  }

  askToHelp() {
    this.router.navigate(['/contact']);
  }
}
