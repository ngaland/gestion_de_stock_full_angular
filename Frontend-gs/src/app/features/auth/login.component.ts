import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div
  class="min-h-[calc(100vh-140px)] flex items-center justify-center px-4 bg-beige-50 bg-cover bg-center bg-no-repeat rounded"
  [style.background-image]="'url(/assets/images/img2.jpg)'"
>
  <div class="w-full max-w-md bg-white bg-opacity-90 border border-blue-900 border-opacity-30 rounded-xl shadow-lg p-6">
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-2xl font-extrabold text-blue-900 tracking-wide">GS Manager</h1>
      <h2 class="text-2xl font-semibold text-blue-900">Log in</h2>
    </div>
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-6">
      <div>
        <label
          for="login"
          class="block text-sm font-semibold text-blue-900 select-none cursor-pointer mb-1"
          >Login</label
        >
        <input
          id="login"
          formControlName="login"
          type="text"
          autocomplete="username"
          placeholder="email or username"
          class="mt-1 block w-full rounded-lg border border-blue-300 bg-beige-100 text-blue-900 placeholder-blue-500 shadow-sm
                 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700 transition"
        />
        <div
          class="mt-1 text-sm text-red-600"
          *ngIf="form.get('login')?.touched && form.get('login')?.invalid"
        >
          <span *ngIf="form.get('login')?.errors?.['required']">Login est requis.</span>
          <span *ngIf="form.get('login')?.errors?.['minlength']">Minimum 3 caractères.</span>
        </div>
      </div>
      <div>
        <label
          for="password"
          class="block text-sm font-semibold text-blue-900 select-none cursor-pointer mb-1"
          >Password</label
        >
        <input
          id="password"
          formControlName="password"
          type="password"
          autocomplete="current-password"
          class="mt-1 block w-full rounded-lg border border-blue-300 bg-beige-100 text-blue-900 shadow-sm
                 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700 transition"
        />
        <div
          class="mt-1 text-sm text-red-600"
          *ngIf="form.get('password')?.touched && form.get('password')?.invalid"
        >
          <span *ngIf="form.get('password')?.errors?.['required']">Mot de passe requis.</span>
          <span *ngIf="form.get('password')?.errors?.['minlength']">Minimum 4 caractères.</span>
        </div>
      </div>
      <button
        [disabled]="form.invalid || loading"
        class="w-full inline-flex items-center justify-center px-4 py-2 rounded-lg bg-blue-900 text-white font-semibold shadow-md
               hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        {{ loading ? 'Signing in...' : 'Sign in' }}
      </button>
    </form>
    <p class="text-sm text-blue-800 mt-6 text-center">
      Don't have an account?
      <a routerLink="/register" class="text-blue-900 underline font-semibold">Sign up</a>
    </p>
    <p *ngIf="error" class="text-sm text-red-600 mt-4 text-center font-semibold">{{ error }}</p>
  </div>
</div>

  `
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  loading = false;
  error: string | null = null;

  form = this.fb.group({
    login: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(4)]]
  });

  onSubmit(): void {
    this.error = null;
    if (this.form.invalid) return;
    this.loading = true;
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/dashboard';
    this.auth.login(this.form.value as any).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigateByUrl(returnUrl);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Login failed. Please check your credentials.';
      }
    });
  }
}
