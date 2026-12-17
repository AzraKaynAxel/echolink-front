import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginComponent {

  protected errorMessage = signal<string>('');

  /** Tracks whether the user has attempted to submit the form. */
  protected readonly submitted = signal<boolean>(false);

  /** Controls password visibility. */
  protected readonly passwordVisible = signal<boolean>(false);

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  /** Defining the form, including its controls and validators */
  form = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    })
  });

  /**
   * after submitting the form
   *
   * First, check that both fields are valid
   *
   * The function returns an error message
   * or retrieves a valid connection and returns to the home page
   */
  sendForm(): void {
    this.submitted.set(true)
    if (this.form.valid) {
      this.authService.login(this.form.getRawValue()).subscribe({
        next: (value) => {
          this.router.navigate(['/']);
        },
        error: (error) => {
          this.errorMessage.set('Les identifiants sont invalides');
        },
      });
    } else {
      this.errorMessage.set('Les identifiants sont invalides');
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

  togglePasswordVisibility(): void {
    this.passwordVisible.update(value => !value);
  }

  /** Removes the message displayed when the form is submitted */
  clearErrorMessage(): void {
    this.errorMessage.set('');
  }

  askToHelp() {
    this.router.navigate(['/contact']);
  }
}
