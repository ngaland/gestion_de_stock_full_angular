import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { EntrepriseService } from '../../core/services/entreprise.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-[70vh] flex items-center justify-center px-4 bg-gray-50">
  <div class="w-full max-w-2xl bg-white border border-gray-300 rounded-2xl shadow-lg p-8">
    <h2 class="text-3xl font-extrabold mb-6 text-gray-900">Create your company</h2>
    <div class="mb-6 text-sm rounded-lg border border-amber-400 bg-amber-100 text-amber-900 p-4 leading-relaxed">
      Aucun mot de passe n'est requis à l'inscription. Un utilisateur ADMIN est créé automatiquement avec votre email comme identifiant et un mot de passe initial <code class="px-2 py-1 bg-white border border-gray-300 rounded font-mono text-sm select-text">som3R&#64;nd0mP&#64;$$word</code>. Vous pourrez le modifier après connexion.
    </div>
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="md:col-span-2">
        <label for="nom" class="block text-sm font-semibold text-gray-800 select-none mb-2">Company name <span class="text-red-600">*</span></label>
        <input id="nom" formControlName="nom" type="text" autocomplete="organization"
          class="w-full rounded-xl border-2 border-gray-300 px-5 py-3 shadow-sm bg-gray-50 placeholder-gray-400 text-gray-900 font-medium
                 transition duration-300 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:border-amber-500" />
        <div class="mt-1 text-sm text-red-600" *ngIf="form.get('nom')?.touched && form.get('nom')?.invalid">
          <span *ngIf="form.get('nom')?.errors?.['required']">Le nom est requis.</span>
          <span *ngIf="form.get('nom')?.errors?.['minlength']">Minimum 2 caractères.</span>
          <span *ngIf="form.get('nom')?.errors?.['maxlength']">Maximum 100 caractères.</span>
        </div>
      </div>

      <div class="md:col-span-2">
        <label for="description" class="block text-sm font-semibold text-gray-800 select-none mb-2">Description <span class="text-red-600">*</span></label>
        <textarea id="description" formControlName="description" rows="3"
          class="w-full rounded-xl border-2 border-gray-300 px-5 py-3 shadow-sm bg-gray-50 placeholder-gray-400 text-gray-900 font-medium
                 transition duration-300 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:border-amber-500"></textarea>
        <div class="mt-1 text-sm text-red-600" *ngIf="form.get('description')?.touched && form.get('description')?.invalid">
          <span *ngIf="form.get('description')?.errors?.['required']">Description requise.</span>
          <span *ngIf="form.get('description')?.errors?.['maxlength']">Maximum 500 caractères.</span>
        </div>
      </div>

      <div>
        <label for="email" class="block text-sm font-semibold text-gray-800 select-none mb-2">Email <span class="text-red-600">*</span></label>
        <input id="email" formControlName="email" type="email" autocomplete="email"
          class="w-full rounded-xl border-2 border-gray-300 px-5 py-3 shadow-sm bg-gray-50 placeholder-gray-400 text-gray-900 font-medium
                 transition duration-300 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:border-amber-500" />
        <div class="mt-1 text-sm text-red-600" *ngIf="form.get('email')?.touched && form.get('email')?.invalid">
          <span *ngIf="form.get('email')?.errors?.['required']">Email requis.</span>
          <span *ngIf="form.get('email')?.errors?.['email']">Format email invalide.</span>
          <span *ngIf="form.get('email')?.errors?.['maxlength']">Maximum 254 caractères.</span>
        </div>
      </div>

      <div>
        <label for="numTel" class="block text-sm font-semibold text-gray-800 select-none mb-2">Phone <span class="text-red-600">*</span></label>
        <input id="numTel" formControlName="numTel" type="tel" autocomplete="tel"
          class="w-full rounded-xl border-2 border-gray-300 px-5 py-3 shadow-sm bg-gray-50 placeholder-gray-400 text-gray-900 font-medium
                 transition duration-300 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:border-amber-500" />
        <div class="mt-1 text-sm text-red-600" *ngIf="form.get('numTel')?.touched && form.get('numTel')?.invalid">
          <span *ngIf="form.get('numTel')?.errors?.['required']">Téléphone requis.</span>
          <span *ngIf="form.get('numTel')?.errors?.['pattern']">Format de téléphone invalide.</span>
        </div>
      </div>

      <div>
        <label for="codeFiscal" class="block text-sm font-semibold text-gray-800 select-none mb-2">Tax ID (Code Fiscal) <span class="text-red-600">*</span></label>
        <input id="codeFiscal" formControlName="codeFiscal" type="text"
          class="w-full rounded-xl border-2 border-gray-300 px-5 py-3 shadow-sm bg-gray-50 placeholder-gray-400 text-gray-900 font-medium
                 transition duration-300 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:border-amber-500" />
        <div class="mt-1 text-sm text-red-600" *ngIf="form.get('codeFiscal')?.touched && form.get('codeFiscal')?.invalid">
          <span *ngIf="form.get('codeFiscal')?.errors?.['required']">Code fiscal requis.</span>
          <span *ngIf="form.get('codeFiscal')?.errors?.['maxlength']">Maximum 50 caractères.</span>
          <span *ngIf="form.get('codeFiscal')?.errors?.['pattern']">Caractères autorisés: lettres, chiffres, espaces et tirets.</span>
        </div>
      </div>

      <div>
        <label for="steWeb" class="block text-sm font-semibold text-gray-800 select-none mb-2">Website</label>
        <input id="steWeb" formControlName="steWeb" type="url" autocomplete="url"
          class="w-full rounded-xl border-2 border-gray-300 px-5 py-3 shadow-sm bg-gray-50 placeholder-gray-400 text-gray-900 font-medium
                 transition duration-300 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:border-amber-500" />
        <div class="mt-1 text-sm text-red-600" *ngIf="form.get('steWeb')?.touched && form.get('steWeb')?.invalid">
          <span *ngIf="form.get('steWeb')?.errors?.['maxlength']">URL trop longue.</span>
          <span *ngIf="form.get('steWeb')?.errors?.['pattern']">URL invalide (doit commencer par http:// ou https://).</span>
        </div>
      </div>

      <div class="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label for="adresse1" class="block text-sm font-semibold text-gray-800 select-none mb-2">Address 1 <span class="text-red-600">*</span></label>
          <input id="adresse1" formControlName="adresse1" type="text" autocomplete="address-line1"
            class="w-full rounded-xl border-2 border-gray-300 px-5 py-3 shadow-sm bg-gray-50 placeholder-gray-400 text-gray-900 font-medium
                   transition duration-300 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:border-amber-500" />
          <div class="mt-1 text-sm text-red-600" *ngIf="form.get('adresse1')?.touched && form.get('adresse1')?.invalid">
            <span *ngIf="form.get('adresse1')?.errors?.['required']">Adresse 1 requise.</span>
            <span *ngIf="form.get('adresse1')?.errors?.['maxlength']">Maximum 255 caractères.</span>
          </div>
        </div>
        <div>
          <label for="adresse2" class="block text-sm font-semibold text-gray-800 select-none mb-2">Address 2</label>
          <input id="adresse2" formControlName="adresse2" type="text" autocomplete="address-line2"
            class="w-full rounded-xl border-2 border-gray-300 px-5 py-3 shadow-sm bg-gray-50 placeholder-gray-400 text-gray-900 font-medium
                   transition duration-300 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:border-amber-500" />
          <div class="mt-1 text-sm text-red-600" *ngIf="form.get('adresse2')?.touched && form.get('adresse2')?.invalid">
            <span *ngIf="form.get('adresse2')?.errors?.['maxlength']">Maximum 255 caractères.</span>
          </div>
        </div>
        <div>
          <label for="ville" class="block text-sm font-semibold text-gray-800 select-none mb-2">City <span class="text-red-600">*</span></label>
          <input id="ville" formControlName="ville" type="text" autocomplete="address-level2"
            class="w-full rounded-xl border-2 border-gray-300 px-5 py-3 shadow-sm bg-gray-50 placeholder-gray-400 text-gray-900 font-medium
                   transition duration-300 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:border-amber-500" />
          <div class="mt-1 text-sm text-red-600" *ngIf="form.get('ville')?.touched && form.get('ville')?.invalid">
            <span *ngIf="form.get('ville')?.errors?.['required']">Ville requise.</span>
            <span *ngIf="form.get('ville')?.errors?.['maxlength']">Maximum 120 caractères.</span>
          </div>
        </div>
        <div>
          <label for="codePostale" class="block text-sm font-semibold text-gray-800 select-none mb-2">Postal Code <span class="text-red-600">*</span></label>
          <input id="codePostale" formControlName="codePostale" type="text" autocomplete="postal-code"
            class="w-full rounded-xl border-2 border-gray-300 px-5 py-3 shadow-sm bg-gray-50 placeholder-gray-400 text-gray-900 font-medium
                   transition duration-300 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:border-amber-500" />
          <div class="mt-1 text-sm text-red-600" *ngIf="form.get('codePostale')?.touched && form.get('codePostale')?.invalid">
            <span *ngIf="form.get('codePostale')?.errors?.['required']">Code postal requis.</span>
            <span *ngIf="form.get('codePostale')?.errors?.['pattern']">Code postal invalide (3 à 10 caractères, lettres/chiffres/espaces/tirets).</span>
          </div>
        </div>
        <div class="md:col-span-2">
          <label for="pays" class="block text-sm font-semibold text-gray-800 select-none mb-2">Country <span class="text-red-600">*</span></label>
          <input id="pays" formControlName="pays" type="text" autocomplete="country-name"
            class="w-full rounded-xl border-2 border-gray-300 px-5 py-3 shadow-sm bg-gray-50 placeholder-gray-400 text-gray-900 font-medium
                   transition duration-300 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:border-amber-500" />
          <div class="mt-1 text-sm text-red-600" *ngIf="form.get('pays')?.touched && form.get('pays')?.invalid">
            <span *ngIf="form.get('pays')?.errors?.['required']">Pays requis.</span>
            <span *ngIf="form.get('pays')?.errors?.['maxlength']">Maximum 120 caractères.</span>
          </div>
        </div>
      </div>

      <div class="md:col-span-2 flex items-center justify-end gap-5 mt-8">
        <a routerLink="/login" class="px-6 py-3 rounded-xl border border-gray-300 text-gray-800 hover:bg-gray-100 transition-shadow shadow-sm hover:shadow-md">Back to login</a>
        <button [disabled]="form.invalid || loading" type="submit"
          class="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-amber-500 text-white font-semibold hover:bg-amber-600 focus:outline-none focus:ring-4 focus:ring-amber-400 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-md">
          {{ loading ? 'Creating...' : 'Create company' }}
        </button>
      </div>  
    </form>
    <p *ngIf="error" class="text-sm text-red-600 mt-5 font-medium">{{ error }}</p>
  </div>
</div>


  `
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private entrepriseService = inject(EntrepriseService);
  private router = inject(Router);

  loading = false;
  error: string | null = null;

  form = this.fb.group({
    nom: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    description: ['', [Validators.required, Validators.maxLength(500)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]],
    numTel: ['', [Validators.required, Validators.pattern(/^[0-9+\s().-]{6,20}$/)]],
    codeFiscal: ['', [Validators.required, Validators.maxLength(50), Validators.pattern(/^[A-Za-z0-9À-ÖØ-öø-ÿ\s-]+$/)]],
    steWeb: ['', [Validators.maxLength(2048), Validators.pattern(/^https?:\/\/.+/)]],
    adresse1: ['', [Validators.required, Validators.maxLength(255)]],
    adresse2: ['', [Validators.maxLength(255)]],
    ville: ['', [Validators.required, Validators.maxLength(120)]],
    codePostale: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9\s-]{3,10}$/)]],
    pays: ['', [Validators.required, Validators.maxLength(120)]]
  });

  onSubmit(): void {
    if (this.form.invalid) return;
    this.error = null;
    this.loading = true;

    const v = this.form.value;
    const payload = {
      nom: v.nom,
      description: v.description,
      email: v.email,
      numTel: v.numTel,
      codeFiscal: v.codeFiscal,
      steWeb: v.steWeb,
      adresse: {
        adresse1: v.adresse1,
        adresse2: v.adresse2,
        ville: v.ville,
        codePostale: v.codePostale,
        pays: v.pays
      }
    } as any;

    this.entrepriseService.save(payload).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Registration failed.';
      }
    });
  }
}
