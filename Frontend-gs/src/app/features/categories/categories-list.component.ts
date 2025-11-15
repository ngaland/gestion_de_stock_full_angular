import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CategoryService } from '../../core/services/category.service';
import { CategoryDto } from '../../models/category.models';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-categories-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section>
    <div class="flex items-center justify-between mb-6">
  <h2 class="text-xl font-bold text-white">Catégories</h2>
  <button
    (click)="startCreate()"
    class="px-4 py-2 rounded-lg bg-black bg-opacity-80 text-white font-semibold
           shadow-md transition duration-300 hover:bg-opacity-60 focus:outline-none focus:ring-2 focus:ring-white"
  >
    Nouvelle catégorie
  </button>
</div>

<div class="overflow-x-auto bg-white bg-opacity-90 border border-black border-opacity-20 rounded-xl shadow-lg">
  <table class="min-w-full text-left text-sm font-semibold text-black">
    <thead class="bg-black bg-opacity-10">
      <tr>
        <th class="px-6 py-4">Code</th>
        <th class="px-6 py-4">Désignation</th>
        <th class="px-6 py-4 w-44">Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let c of categories" class="border-t border-black border-opacity-10 hover:bg-black hover:bg-opacity-5 transition-colors duration-200">
        <td class="px-6 py-4">{{ c.code }}</td>
        <td class="px-6 py-4">{{ c.designation }}</td>
        <td class="px-6 py-4 space-x-3">
          <button
            (click)="startEdit(c)"
            class="inline-flex items-center justify-center w-32 px-3 py-2 rounded-lg border border-orange-400 text-orange-700 bg-white font-semibold
                   hover:bg-orange-600 hover:text-white transition-colors duration-200"
          >
            Éditer
          </button>
          <button
            (click)="remove(c)"
            class="inline-flex items-center justify-center w-32 px-3 py-2 rounded-lg border border-red-500 text-red-600 bg-white font-semibold
                   hover:bg-red-600 hover:text-white transition-colors duration-200"
          >
            Supprimer
          </button>
        </td>
      </tr>
      <tr *ngIf="categories.length === 0" class="border-t border-black border-opacity-10">
        <td colspan="3" class="px-6 py-8 text-center text-black text-opacity-50 italic">
          Aucune catégorie.
        </td>
      </tr>
    </tbody>
  </table>
</div>


      <div *ngIf="editing" class="mt-6 bg-white border rounded-xl shadow-md p-6">
  <h3 class="font-bold mb-5 text-orange-700 text-lg">{{ form.value.id ? 'Modifier' : 'Créer' }} une catégorie</h3>
  <form [formGroup]="form" (ngSubmit)="save()" class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <input type="hidden" formControlName="id" />
    <div>
      <label for="code" class="block text-sm font-semibold text-orange-600 select-none mb-1">
        Code <span class="text-orange-500">*</span>
      </label>
      <input
        id="code"
        formControlName="code"
        type="text"
        class="mt-1 block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900
               shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
      />
      <div class="mt-1 text-sm text-orange-600" *ngIf="form.get('code')?.touched && form.get('code')?.invalid">
        <span *ngIf="form.get('code')?.errors?.['required']">Code requis.</span>
      </div>
    </div>
    <div>
      <label for="designation" class="block text-sm font-semibold text-orange-600 select-none mb-1">
        Désignation <span class="text-orange-500">*</span>
      </label>
      <input
        id="designation"
        formControlName="designation"
        type="text"
        class="mt-1 block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900
               shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
      />
      <div class="mt-1 text-sm text-orange-600" *ngIf="form.get('designation')?.touched && form.get('designation')?.invalid">
        <span *ngIf="form.get('designation')?.errors?.['required']">Désignation requise.</span>
      </div>
    </div>
    <div class="md:col-span-2 flex items-center gap-4 mt-5">
      <button
        [disabled]="form.invalid || saving"
        class="px-5 py-2 rounded-lg bg-orange-600 text-white font-semibold shadow-md
               hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        {{ saving ? 'Enregistrement...' : 'Enregistrer' }}
      </button>
      <button
        type="button"
        (click)="cancel()"
        class="px-5 py-2 rounded-lg border border-orange-300 text-orange-700 font-semibold
               hover:bg-orange-100 transition"
      >
        Annuler
      </button>
    </div>
  </form>
  <p *ngIf="error" class="mt-4 text-sm text-orange-600 font-semibold">{{ error }}</p>
</div>

    </section>
  `
})
export class CategoriesListComponent {
  private api = inject(CategoryService);
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);

  categories: CategoryDto[] = [];
  editing = false;
  saving = false;
  error: string | null = null;

  form = this.fb.group({
    id: [undefined as number | undefined],
    code: ['', [Validators.required]],
    designation: ['', [Validators.required]]
  });

  constructor() {
    this.load();
  }

  load() {
    this.api.findAll().subscribe({
      next: (data) => this.categories = data || [],
      error: (err) => this.error = err?.error?.message || 'Chargement impossible'
    });
  }

  startCreate() {
    this.form.reset({ id: undefined, code: '', designation: '' });
    this.editing = true;
  }

  startEdit(c: CategoryDto) {
    this.form.patchValue({ id: c.id, code: c.code || '', designation: c.designation || '' });
    this.editing = true;
  }

  cancel() {
    this.editing = false;
    this.error = null;
  }

  save() {
    if (this.form.invalid) return;
    this.saving = true;
    this.error = null;
    const dto: CategoryDto = {
      id: this.form.value.id!,
      code: this.form.value.code!,
      designation: this.form.value.designation!,
      idEntreprise: this.auth.getEntrepriseId() ?? undefined
    } as any;
    this.api.save(dto).subscribe({
      next: () => { this.saving = false; this.editing = false; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Erreur enregistrement'; }
    });
  }

  remove(c: CategoryDto) {
    if (!c.id) return;
    if (!confirm('Supprimer cette catégorie ?')) return;
    this.api.delete(c.id).subscribe({
      next: () => this.load(),
      error: (err) => this.error = err?.error?.message || 'Suppression impossible'
    });
  }
}
