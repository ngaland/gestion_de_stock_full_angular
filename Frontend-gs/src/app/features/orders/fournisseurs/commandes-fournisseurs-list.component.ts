import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommandeFournisseurService, CommandeFournisseurDto } from '../../../core/services/commande-fournisseur.service';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { FournisseurService } from '../../../core/services/fournisseur.service';
import { FournisseurDto } from '../../../models/fournisseur.models';

@Component({
  selector: 'app-commandes-fournisseurs-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <section>
    <div class="flex items-center justify-between mb-6">
  <h2 class="text-xl font-bold text-orange-900">Commandes Fournisseurs</h2>
  <button
    (click)="startCreate()"
    class="px-4 py-2 rounded-lg bg-orange-600 bg-opacity-80 text-white font-semibold
           shadow-md transition duration-300 hover:bg-opacity-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
  >
    Nouvelle commande
  </button>
</div>

<div class="overflow-x-auto bg-beige-50 border border-orange-200 rounded-xl shadow-lg">
  <table class="min-w-full text-left text-sm font-semibold text-orange-900">
    <thead class="bg-orange-100 bg-opacity-40 border-b border-orange-300">
      <tr>
        <th class="px-6 py-4">Code</th>
        <th class="px-6 py-4">État</th>
        <th class="px-6 py-4">Fournisseur</th>
        <th class="px-6 py-4 w-44">Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr
        *ngFor="let o of commandes"
        class="border-t border-orange-200 hover:bg-orange-100 hover:bg-opacity-30 transition-colors duration-200"
      >
        <td class="px-6 py-4 align-middle">{{ o.code }}</td>
        <td class="px-6 py-4 align-middle">{{ o.etatCommande }}</td>
        <td class="px-6 py-4 align-middle">{{ o.fournisseur?.nom }} {{ o.fournisseur?.prenom }}</td>
        <td class="px-6 py-4 align-middle space-x-3">
          <button
            (click)="remove(o)"
            class="inline-flex items-center justify-center w-32 px-3 py-2 rounded-lg border border-red-500 bg-white text-red-600 font-semibold
                   hover:bg-red-600 hover:text-white transition-colors duration-200"
          >
            Supprimer
          </button>
          <a
            [routerLink]="['/dashboard/commandes-fournisseurs', o.id]"
            class="inline-block px-3 py-1.5 rounded-lg border border-orange-400 bg-white text-orange-700 font-semibold
                   hover:bg-orange-300 hover:text-orange-900 transition-colors duration-200"
          >
            Détails
          </a>
        </td>
      </tr>
      <tr *ngIf="commandes.length === 0" class="border-t border-orange-200">
        <td colspan="4" class="px-6 py-8 text-center text-orange-600 italic">
          Aucune commande.
        </td>
      </tr>
    </tbody>
  </table>
</div>

      <div *ngIf="editing" class="mt-6 bg-white border rounded-xl shadow-md p-6">
  <h3 class="font-bold mb-5 text-orange-700 text-lg">Créer une commande</h3>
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
    </div>
    <div>
      <label for="fournisseurId" class="block text-sm font-semibold text-orange-600 select-none mb-1">Fournisseur</label>
      <select
        id="fournisseurId"
        formControlName="fournisseurId"
        class="mt-1 block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900
               shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
      >
        <option [ngValue]="undefined" disabled>-- Sélectionner un fournisseur --</option>
        <option *ngFor="let f of fournisseurs" [ngValue]="f.id">{{ f.nom }} {{ f.prenom }}</option>
      </select>
      <div
        class="mt-1 text-sm text-orange-600"
        *ngIf="form.get('fournisseurId')?.touched && form.get('fournisseurId')?.invalid"
      >
        <span *ngIf="form.get('fournisseurId')?.errors?.['required']">Fournisseur requis.</span>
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
export class CommandesFournisseursListComponent {
  private api = inject(CommandeFournisseurService);
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private fournisseurService = inject(FournisseurService);

  commandes: CommandeFournisseurDto[] = [];
  fournisseurs: FournisseurDto[] = [];
  editing = false;
  saving = false;
  error: string | null = null;

  form = this.fb.group({
    code: ['', [Validators.required]],
    fournisseurId: [undefined as number | undefined, [Validators.required]]
  });

  constructor() { this.load(); }

  load() {
    this.api.findAll().subscribe({
      next: (data) => this.commandes = data || [],
      error: (err) => this.error = err?.error?.message || 'Chargement impossible'
    });
  }

  startCreate() { this.form.reset({ code: '', fournisseurId: undefined }); this.editing = true; this.loadFournisseurs(); }
  cancel() { this.editing = false; this.error = null; }

  loadFournisseurs() {
    this.fournisseurService.findAll().subscribe({
      next: (data) => this.fournisseurs = data || [],
      error: () => this.fournisseurs = []
    });
  }

  save() {
    if (this.form.invalid) return;
    this.saving = true; this.error = null;
    const dto: CommandeFournisseurDto = {
      code: this.form.value.code!,
      dateCommande: new Date().toISOString(),
      etatCommande: 'EN_PREPARATION' as any,
      fournisseur: this.form.value.fournisseurId ? { id: this.form.value.fournisseurId } : undefined,
      idEntreprise: this.auth.getEntrepriseId() ?? undefined
    } as any;
    this.api.save(dto).subscribe({
      next: () => { this.saving = false; this.editing = false; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Erreur enregistrement'; }
    });
  }

  remove(o: CommandeFournisseurDto) {
    if (!o.id) return;
    if (!confirm('Supprimer cette commande ?')) return;
    this.api.delete(o.id).subscribe({
      next: () => this.load(),
      error: (err) => this.error = err?.error?.message || 'Suppression impossible'
    });
  }
}
