import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommandeClientService, CommandeClientDto } from '../../../core/services/commande-client.service';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ClientService } from '../../../core/services/client.service';
import { ClientDto } from '../../../models/client.models';

@Component({
  selector: 'app-commandes-clients-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <section>
    <div class="flex items-center justify-between mb-6">
  <h2 class="text-xl font-bold text-yellow-900">Commandes Clients</h2>
  <button
    (click)="startCreate()"
    class="px-4 py-2 rounded-lg bg-yellow-700 bg-opacity-80 text-white font-semibold
           shadow-md transition duration-300 hover:bg-opacity-100 focus:outline-none focus:ring-2 focus:ring-yellow-500"
  >
    Nouvelle commande
  </button>
</div>

<div class="overflow-x-auto bg-beige-50 border border-yellow-200 rounded-xl shadow-lg">
  <table class="min-w-full text-left text-sm font-semibold text-yellow-900">
    <thead class="bg-yellow-100 bg-opacity-40 border-b border-yellow-300">
      <tr>
        <th class="px-6 py-4">Code</th>
        <th class="px-6 py-4">État</th>
        <th class="px-6 py-4">Client</th>
        <th class="px-6 py-4 w-44">Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr
        *ngFor="let o of commandes"
        class="border-t border-yellow-200 hover:bg-yellow-100 hover:bg-opacity-30 transition-colors duration-200"
      >
        <td class="px-6 py-4 align-middle">{{ o.code }}</td>
        <td class="px-6 py-4 align-middle">{{ o.etatCommande }}</td>
        <td class="px-6 py-4 align-middle">{{ o.client?.nom }} {{ o.client?.prenom }}</td>
        <td class="px-6 py-4 align-middle space-x-3">
          <button
            (click)="remove(o)"
            class="inline-flex items-center justify-center w-32 px-3 py-2 rounded-lg border border-red-500 bg-white text-red-600 font-semibold
                   hover:bg-red-600 hover:text-white transition-colors duration-200"
          >
            Supprimer
          </button>
          <a
            [routerLink]="['/dashboard/commandes-clients', o.id]"
            class="inline-block px-3 py-1.5 rounded-lg border border-yellow-400 bg-white text-yellow-700 font-semibold
                   hover:bg-yellow-300 hover:text-yellow-900 transition-colors duration-200"
          >
            Détails
          </a>
        </td>
      </tr>
      <tr *ngIf="commandes.length === 0" class="border-t border-yellow-200">
        <td colspan="4" class="px-6 py-8 text-center text-yellow-600 italic">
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
      <label for="clientId" class="block text-sm font-semibold text-orange-600 select-none mb-1">Client</label>
      <select
        id="clientId"
        formControlName="clientId"
        class="mt-1 block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900
               shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
      >
        <option [ngValue]="undefined" disabled>-- Sélectionner un client --</option>
        <option *ngFor="let c of clients" [ngValue]="c.id">{{ c.nom }} {{ c.prenom }}</option>
      </select>
      <div
        class="mt-1 text-sm text-orange-600"
        *ngIf="form.get('clientId')?.touched && form.get('clientId')?.invalid"
      >
        <span *ngIf="form.get('clientId')?.errors?.['required']">Client requis.</span>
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
export class CommandesClientsListComponent {
  private api = inject(CommandeClientService);
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private clientService = inject(ClientService);

  commandes: CommandeClientDto[] = [];
  clients: ClientDto[] = [];
  editing = false;
  saving = false;
  error: string | null = null;

  form = this.fb.group({
    code: ['', [Validators.required]],
    clientId: [undefined as number | undefined, [Validators.required]]
  });

  constructor() { this.load(); }

  load() {
    this.api.findAll().subscribe({
      next: (data) => this.commandes = data || [],
      error: (err) => this.error = err?.error?.message || 'Chargement impossible'
    });
  }

  startCreate() { this.form.reset({ code: '', clientId: undefined }); this.editing = true; this.loadClients(); }
  cancel() { this.editing = false; this.error = null; }

  loadClients() {
    this.clientService.findAll().subscribe({
      next: (data) => this.clients = data || [],
      error: () => this.clients = []
    });
  }

  save() {
    if (this.form.invalid) return;
    this.saving = true; this.error = null;
    const dto: CommandeClientDto = {
      code: this.form.value.code!,
      dateCommande: new Date().toISOString(),
      etatCommande: 'EN_PREPARATION' as any,
      client: this.form.value.clientId ? { id: this.form.value.clientId } : undefined,
      idEntreprise: this.auth.getEntrepriseId() ?? undefined
    } as any;
    this.api.save(dto).subscribe({
      next: () => { this.saving = false; this.editing = false; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Erreur enregistrement'; }
    });
  }

  remove(o: CommandeClientDto) {
    if (!o.id) return;
    if (!confirm('Supprimer cette commande ?')) return;
    this.api.delete(o.id).subscribe({
      next: () => this.load(),
      error: (err) => this.error = err?.error?.message || 'Suppression impossible'
    });
  }
}
