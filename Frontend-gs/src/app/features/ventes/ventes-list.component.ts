import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { VentesService, VentesDto } from '../../core/services/ventes.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-ventes-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section>
    <div class="flex items-center justify-between mb-6">
  <h2 class="text-xl font-bold text-purple-900">Ventes</h2>
  <button
    (click)="startCreate()"
    class="px-4 py-2 rounded-lg bg-purple-700 bg-opacity-80 text-white font-semibold
           shadow-md transition duration-300 hover:bg-opacity-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
  >
    Nouvelle vente
  </button>
</div>

<div class="overflow-x-auto bg-beige-50 border border-purple-200 rounded-xl shadow-lg">
  <table class="min-w-full text-left text-sm font-semibold text-purple-900">
    <thead class="bg-purple-100 bg-opacity-40 border-b border-purple-300">
      <tr>
        <th class="px-6 py-4">Code</th>
        <th class="px-6 py-4">Commentaire</th>
        <th class="px-6 py-4 w-44">Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr
        *ngFor="let v of ventes"
        class="border-t border-purple-200 hover:bg-purple-100 hover:bg-opacity-30 transition-colors duration-200"
      >
        <td class="px-6 py-4 align-middle">{{ v.code }}</td>
        <td class="px-6 py-4 align-middle">{{ v.commentaire }}</td>
        <td class="px-6 py-4 align-middle">
          <button
            (click)="remove(v)"
            class="inline-flex items-center justify-center w-32 px-3 py-2 rounded-lg border border-red-500 bg-white text-red-600 font-semibold
                   hover:bg-red-600 hover:text-white transition-colors duration-200"
          >
            Supprimer
          </button>
        </td>
      </tr>
      <tr *ngIf="ventes.length === 0" class="border-t border-purple-200">
        <td colspan="3" class="px-6 py-8 text-center text-purple-600 italic">
          Aucune vente.
        </td>
      </tr>
    </tbody>
  </table>
</div>


      <div *ngIf="editing" class="mt-6 bg-white border rounded-xl shadow-md p-6">
  <h3 class="font-bold mb-5 text-orange-700 text-lg">Créer une vente</h3>
  <form [formGroup]="form" (ngSubmit)="save()" class="grid grid-cols-1 md:grid-cols-2 gap-6">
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
    <div class="md:col-span-2">
      <label for="commentaire" class="block text-sm font-semibold text-orange-600 select-none mb-1">Commentaire</label>
      <textarea
        id="commentaire"
        formControlName="commentaire"
        rows="3"
        class="mt-1 block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900
               shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition resize-none"
      ></textarea>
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
export class VentesListComponent {
  private api = inject(VentesService);
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);

  ventes: VentesDto[] = [];
  editing = false;
  saving = false;
  error: string | null = null;

  form = this.fb.group({
    code: ['', [Validators.required]],
    commentaire: ['']
  });

  constructor() { this.load(); }

  load() {
    this.api.findAll().subscribe({
      next: (data) => this.ventes = data || [],
      error: (err) => this.error = err?.error?.message || 'Chargement impossible'
    });
  }

  startCreate() { this.form.reset({ code: '', commentaire: '' }); this.editing = true; }

  cancel() { this.editing = false; this.error = null; }

  save() {
    if (this.form.invalid) return;
    this.saving = true; this.error = null;
    const dto: VentesDto = {
      code: this.form.value.code!,
      commentaire: this.form.value.commentaire || undefined,
      dateVente: new Date().toISOString(),
      idEntreprise: this.auth.getEntrepriseId() ?? undefined,
      ligneVentes: []
    };
    this.api.save(dto).subscribe({
      next: () => { this.saving = false; this.editing = false; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Erreur enregistrement'; }
    });
  }

  remove(v: VentesDto) {
    if (!v.id) return;
    if (!confirm('Supprimer cette vente ?')) return;
    this.api.delete(v.id).subscribe({
      next: () => this.load(),
      error: (err) => this.error = err?.error?.message || 'Suppression impossible'
    });
  }
}
