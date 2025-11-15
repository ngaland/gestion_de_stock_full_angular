import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormControl } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommandeClientService, CommandeClientDto } from '../../../core/services/commande-client.service';
import { LigneCommandeClientDto } from '../../../models/ligne-commande-client.models';
import { ClientService } from '../../../core/services/client.service';
import { ClientDto } from '../../../models/client.models';

@Component({
  selector: 'app-commande-client-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <section>
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-xl font-semibold">Commande Client - {{ commande?.code || '#' + id }}</h2>
        <a routerLink="/dashboard/commandes-clients" class="px-3 py-1.5 rounded-md border hover:bg-gray-50">Retour</a>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div class="bg-white border rounded-xl shadow-sm p-4">
          <div class="text-sm text-gray-600">État</div>
          <div class="mt-1 font-medium">{{ commande?.etatCommande || '-' }}</div>
          <div class="mt-3 flex gap-2">
            <select [formControl]="etatCtrl" class="block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-900 focus:ring-gray-900">
              <option value="EN_PREPARATION">EN_PREPARATION</option>
              <option value="VALIDEE">VALIDEE</option>
              <option value="LIVREE">LIVREE</option>
            </select>
            <button (click)="applyEtat()" class="px-3 py-2 rounded-md border hover:bg-gray-50">Appliquer</button>
          </div>
        </div>

        <div class="bg-white border rounded-xl shadow-sm p-4">
          <div class="text-sm text-gray-600">Client</div>
          <div class="mt-1 font-medium">
            <ng-container *ngIf="commande?.client; else noClient">
              {{ commande?.client?.nom }} {{ commande?.client?.prenom }}
            </ng-container>
            <ng-template #noClient>-</ng-template>
          </div>
          <div class="mt-3 flex gap-2">
            <select [formControl]="clientCtrl" class="block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-900 focus:ring-gray-900">
              <option [ngValue]="null" disabled>-- Sélectionner un client --</option>
              <option *ngFor="let c of clients" [ngValue]="c.id">{{ c.nom }} {{ c.prenom }}</option>
            </select>
            <button (click)="applyClient()" class="px-3 py-2 rounded-md border hover:bg-gray-50">Changer</button>
          </div>
        </div>

        <div class="bg-white border rounded-xl shadow-sm p-4">
          <div class="text-sm text-gray-600">Informations</div>
          <div class="mt-1">Code: <span class="font-medium">{{ commande?.code }}</span></div>
          <div class="mt-1">Date: <span class="font-medium">{{ commande?.dateCommande }}</span></div>
        </div>
      </div>

      <div class="overflow-x-auto bg-white border rounded-xl shadow-sm">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-3 py-2">Ligne</th>
              <th class="px-3 py-2">Article ID</th>
              <th class="px-3 py-2">Quantité</th>
              <th class="px-3 py-2">PU</th>
              <th class="px-3 py-2 w-72">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let l of lignes; let i = index" class="border-t">
              <td class="px-3 py-2">{{ l.id }}</td>
              <td class="px-3 py-2">{{ l.article?.id }}</td>
              <td class="px-3 py-2">{{ l.quantite }}</td>
              <td class="px-3 py-2">{{ l.prixUnitaire }}</td>
              <td class="px-3 py-2">
                <div class="flex flex-wrap gap-2 items-center">
                  <input type="number" [formControl]="quantiteCtrls[i]" placeholder="Quantité" class="w-28 rounded-md border-gray-300 shadow-sm focus:border-gray-900 focus:ring-gray-900" />
                  <button (click)="applyQuantite(l, i)" class="px-2 py-1 rounded border hover:bg-gray-50">MAJ Qté</button>
                  <input type="number" [formControl]="articleCtrls[i]" placeholder="Article ID" class="w-28 rounded-md border-gray-300 shadow-sm focus:border-gray-900 focus:ring-gray-900" />
                  <button (click)="applyArticle(l, i)" class="px-2 py-1 rounded border hover:bg-gray-50">Changer Art.</button>
                  <button (click)="deleteLigne(l)" class="px-2 py-1 rounded border border-red-300 text-red-700 hover:bg-red-50">Supprimer</button>
                </div>
              </td>
            </tr>
            <tr *ngIf="lignes.length === 0" class="border-t">
              <td colspan="5" class="px-3 py-4 text-center text-gray-500">Aucune ligne</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p *ngIf="message" class="mt-4 text-sm text-emerald-700">{{ message }}</p>
      <p *ngIf="error" class="mt-2 text-sm text-red-600">{{ error }}</p>
    </section>
  `
})
export class CommandeClientDetailComponent {
  private route = inject(ActivatedRoute);
  private api = inject(CommandeClientService);
  private fb = inject(FormBuilder);
  private clientService = inject(ClientService);

  id = Number(this.route.snapshot.paramMap.get('id'));
  commande: CommandeClientDto | null = null;
  lignes: LigneCommandeClientDto[] = [];
  clients: ClientDto[] = [];

  etatCtrl = new FormControl<'EN_PREPARATION' | 'VALIDEE' | 'LIVREE'>('EN_PREPARATION');
  clientCtrl = new FormControl<number | null>(null);
  quantiteCtrls: FormControl<number | null>[] = [];
  articleCtrls: FormControl<number | null>[] = [];

  message: string | null = null;
  error: string | null = null;

  constructor() { this.loadAll(); this.loadClients(); }

  private loadAll() {
    if (!this.id) return;
    this.api.findById(this.id).subscribe({
      next: (c) => { this.commande = c; if (c?.etatCommande) this.etatCtrl.setValue(c.etatCommande as any); this.clientCtrl.setValue(c?.client?.id || null); },
      error: () => this.error = 'Commande introuvable'
    });
    this.api.lignes(this.id).subscribe({
      next: (l) => { this.lignes = l || []; this.quantiteCtrls = this.lignes.map(() => new FormControl<number | null>(null)); this.articleCtrls = this.lignes.map(() => new FormControl<number | null>(null)); },
      error: () => this.error = 'Lignes introuvables'
    });
  }

  private loadClients() {
    this.clientService.findAll().subscribe({
      next: (data) => this.clients = data || [],
      error: () => this.clients = []
    });
  }

  applyEtat() {
    if (!this.id) return;
    const etat = this.etatCtrl.value as any;
    this.api.updateEtatCommande(this.id, etat).subscribe({ next: () => { this.message = 'État mis à jour'; this.loadAll(); }, error: () => this.error = 'Échec mise à jour état' });
  }

  applyClient() {
    if (!this.id || !this.clientCtrl.value) return;
    this.api.updateClient(this.id, Number(this.clientCtrl.value)).subscribe({ next: () => { this.message = 'Client mis à jour'; this.loadAll(); }, error: () => this.error = 'Échec mise à jour client' });
  }

  applyQuantite(l: LigneCommandeClientDto, i: number) {
    const q = Number(this.quantiteCtrls[i].value || 0);
    if (!this.id || !l.id || !q) return;
    this.api.updateQuantite(this.id, l.id, q).subscribe({ next: () => { this.message = 'Quantité mise à jour'; this.loadAll(); }, error: () => this.error = 'Échec mise à jour quantité' });
  }

  applyArticle(l: LigneCommandeClientDto, i: number) {
    const art = Number(this.articleCtrls[i].value || 0);
    if (!this.id || !l.id || !art) return;
    this.api.updateArticle(this.id, l.id, art).subscribe({ next: () => { this.message = 'Article changé'; this.loadAll(); }, error: () => this.error = 'Échec changement article' });
  }

  deleteLigne(l: LigneCommandeClientDto) {
    if (!this.id || !l.id) return;
    if (!confirm('Supprimer cette ligne ?')) return;
    this.api.deleteArticle(this.id, l.id).subscribe({ next: () => { this.message = 'Ligne supprimée'; this.loadAll(); }, error: () => this.error = 'Échec suppression' });
  }
}
