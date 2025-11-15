import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { UserService } from '../../core/services/user.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section class="max-w-md mx-auto bg-beige-50 p-6 rounded-xl shadow-md">
  <h2 class="text-2xl font-bold mb-6 text-[rgb(115,14,81)] text-center">Changer le mot de passe</h2>
  
  <div class="text-sm text-gray-600 mb-5 text-center" *ngIf="currentEmail">
    Connecté en tant que <strong class="text-[rgb(115,14,81)]">{{ currentEmail }}</strong>
  </div>

  <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-6">
    <div>
      <label for="motDePasse" class="block text-sm font-semibold text-[rgb(115,14,81)] select-none mb-1">
        Nouveau mot de passe <span class="text-red-600">*</span>
      </label>
      <input
        id="motDePasse"
        type="password"
        formControlName="motDePasse"
        class="mt-1 block w-full rounded-lg border border-gray-300 bg-white text-[rgb(115,14,81)] placeholder-gray-400 shadow-sm
               focus:outline-none focus:ring-2 focus:ring-[rgb(115,14,81)] focus:border-[rgb(115,14,81)] transition"
        placeholder="Entrez votre nouveau mot de passe"
      />
      <div class="mt-1 text-sm text-red-600" *ngIf="form.get('motDePasse')?.touched && form.get('motDePasse')?.invalid">
        <span *ngIf="form.get('motDePasse')?.errors?.['required']">Requis.</span>
        <span *ngIf="form.get('motDePasse')?.errors?.['minlength']">Minimum 6 caractères.</span>
      </div>
    </div>

    <div>
      <label for="confirmMotDePasse" class="block text-sm font-semibold text-[rgb(115,14,81)] select-none mb-1">
        Confirmation <span class="text-red-600">*</span>
      </label>
      <input
        id="confirmMotDePasse"
        type="password"
        formControlName="confirmMotDePasse"
        class="mt-1 block w-full rounded-lg border border-gray-300 bg-white text-[rgb(115,14,81)] placeholder-gray-400 shadow-sm
               focus:outline-none focus:ring-2 focus:ring-[rgb(115,14,81)] focus:border-[rgb(115,14,81)] transition"
        placeholder="Confirmez votre mot de passe"
      />
      <div class="mt-1 text-sm text-red-600" *ngIf="form.get('confirmMotDePasse')?.touched && form.get('confirmMotDePasse')?.invalid">
        <span *ngIf="form.get('confirmMotDePasse')?.errors?.['required']">Requis.</span>
        <span *ngIf="form.errors?.['mismatch']">Les mots de passe ne correspondent pas.</span>
      </div>
    </div>

    <button
      [disabled]="form.invalid || loading"
      class="w-full px-4 py-3 rounded-lg bg-[rgb(115,14,81)] text-white font-semibold shadow-md
             hover:bg-[rgb(96,11,67)] disabled:opacity-50 disabled:cursor-not-allowed transition"
    >
      {{ loading ? 'Mise à jour...' : 'Mettre à jour' }}
    </button>

    <div *ngIf="message" class="mt-4 text-sm text-emerald-700 text-center font-semibold">{{ message }}</div>
    <div *ngIf="error" class="mt-4 text-sm text-red-600 text-center font-semibold">{{ error }}</div>
  </form>
</section>


  `
})
export class ChangePasswordComponent {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private auth = inject(AuthService);

  loading = false;
  error: string | null = null;
  message: string | null = null;
  userId: number | null = null;
  currentEmail: string | null = null;

  form = this.fb.group({
    motDePasse: ['', [Validators.required, Validators.minLength(6)]],
    confirmMotDePasse: ['', [Validators.required]]
  }, { validators: (group) => {
    const p = group.get('motDePasse')?.value;
    const c = group.get('confirmMotDePasse')?.value;
    return p && c && p !== c ? { mismatch: true } : null;
  }});

  constructor() {
    this.currentEmail = this.auth.getCurrentEmail();
    if (this.currentEmail) {
      this.userService.findByEmail(this.currentEmail).subscribe({
        next: (u) => this.userId = u?.id ?? null,
        error: () => this.userId = null
      });
    }
  }

  onSubmit() {
    if (this.form.invalid || !this.userId) { this.error = !this.userId ? 'Utilisateur introuvable.' : null; return; }
    this.loading = true; this.error = null; this.message = null;
    const dto = {
      id: this.userId!,
      motDePasse: this.form.value.motDePasse!,
      confirmMotDePasse: this.form.value.confirmMotDePasse!
    };
    this.userService.changePassword(dto).subscribe({
      next: () => { this.loading = false; this.message = 'Mot de passe changé avec succès.'; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Échec de la mise à jour.'; }
    });
  }
}
