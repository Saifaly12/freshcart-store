import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/autth/services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-forgot',
  styleUrl: './forgot.component.css',
  templateUrl: './forgot.component.html',
})
export class ForgotComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  isPasswordVisible: boolean = false;
  togglePasswordVisibility(): void {
    this.isPasswordVisible = !this.isPasswordVisible;
  }

  step = signal<number>(1);

  email: FormControl = new FormControl('', [Validators.required]);

  code: FormControl = new FormControl('', [Validators.required]);

  password: FormControl = new FormControl('', [
    Validators.required,
    Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
  ]);

  submitEmail(eve?: SubmitEvent): void {
    eve?.preventDefault();
    if (this.email.valid) {
      // here logic
      const data = {
        email: this.email.value,
      };

      // send api data
      this.authService.forgotPassword(data).subscribe({
        next: (res) => {
          this.step.set(2);
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }
  submitCode(eve: SubmitEvent): void {
    eve.preventDefault();
    if (this.code.valid) {
      // here logic
      const data = {
        resetCode: this.code.value,
      };

      this.authService.verifyResetCode(data).subscribe({
        next: (res) => {
          this.step.set(3);
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }
  submitPassword(eve: SubmitEvent): void {
    eve.preventDefault();
    if (this.password.valid) {
      // here logic
      const data = {
        email: this.email.value,
        newPassword: this.password.value,
      };
      this.authService.resetPassword(data).subscribe({
        next: () => {
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }
}
