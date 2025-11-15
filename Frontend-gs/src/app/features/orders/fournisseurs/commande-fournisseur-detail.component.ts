import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormControl } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommandeFournisseurService, CommandeFournisseurDto } from '../../../core/services/commande-fournisseur.service';
import { LigneCommandeFournisseurDto } from '../../../models/ligne-commande-fournisseur.models';
import { FournisseurService } from '../../../core/services/fournisseur.service';
import { FournisseurDto } from '../../../models/fournisseur.models';

@Component({
  selector: 'app-commande-fournisseur-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <section>
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-xl font-semibold">Commande Fournisseur - {{ commande?.code || '#' + id }}</h2>
        <a routerLink="/dashboard/commandes-fournisseurs" class="px-3 py-1.5 rounded-md border hover:bg-gray-50">Retour</a>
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
          <div class="text-sm text-gray-600">Fournisseur</div>
          <div class="mt-1 font-medium">
            <ng-container *ngIf="commande?.fournisseur; else noFour">
              {{ commande?.fournisseur?.nom }} {{ commande?.fournisseur?.prenom }}
            </ng-container>
            <ng-template #noFour>-</ng-template>
          </div>
          <div class="mt-3 flex gap-2">
            <select [formControl]="fournisseurCtrl" class="block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-900 focus:ring-gray-900">
              <option [ngValue]="null" disabled>-- Sélectionner un fournisseur --</option>
              <option *ngFor="let f of fournisseurs" [ngValue]="f.id">{{ f.nom }} {{ f.prenom }}</option>
            </select>
            <button (click)="applyFournisseur()" class="px-3 py-2 rounded-md border hover:bg-gray-50">Changer</button>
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
export class CommandeFournisseurDetailComponent {
  private route = inject(ActivatedRoute);
  private api = inject(CommandeFournisseurService);
  private fb = inject(FormBuilder);
  private fournisseurService = inject(FournisseurService);

  id = Number(this.route.snapshot.paramMap.get('id'));
  commande: CommandeFournisseurDto | null = null;
  lignes: LigneCommandeFournisseurDto[] = [];
  fournisseurs: FournisseurDto[] = [];

  etatCtrl = new FormControl<'EN_PREPARATION' | 'VALIDEE' | 'LIVREE'>('EN_PREPARATION');
  fournisseurCtrl = new FormControl<number | null>(null);
  quantiteCtrls: FormControl<number | null>[] = [];
  articleCtrls: FormControl<number | null>[] = [];

  message: string | null = null;
  error: string | null = null;

  constructor() { this.loadAll(); this.loadFournisseurs(); }

  private loadAll() {
    if (!this.id) return;
    this.api.findById(this.id).subscribe({
      next: (c) => { this.commande = c; if (c?.etatCommande) this.etatCtrl.setValue(c.etatCommande as any); this.fournisseurCtrl.setValue(c?.fournisseur?.id || null); },
      error: () => this.error = 'Commande introuvable'
    });
    this.api.lignes(this.id).subscribe({
      next: (l) => { this.lignes = l || []; this.quantiteCtrls = this.lignes.map(() => new FormControl<number | null>(null)); this.articleCtrls = this.lignes.map(() => new FormControl<number | null>(null)); },
      error: () => this.error = 'Lignes introuvables'
    });
  }

  private loadFournisseurs() {
    this.fournisseurService.findAll().subscribe({
      next: (data) => this.fournisseurs = data || [],
      error: () => this.fournisseurs = []
    });
  }

  applyEtat() {
    if (!this.id) return;
    const etat = this.etatCtrl.value as any;
    this.api.updateEtatCommande(this.id, etat).subscribe({ next: () => { this.message = 'État mis à jour'; this.loadAll(); }, error: () => this.error = 'Échec mise à jour état' });
  }

  applyFournisseur() {
    if (!this.id || !this.fournisseurCtrl.value) return;
    this.api.updateFournisseur(this.id, Number(this.fournisseurCtrl.value)).subscribe({ next: () => { this.message = 'Fournisseur mis à jour'; this.loadAll(); }, error: () => this.error = 'Échec mise à jour fournisseur' });
  }

  applyQuantite(l: LigneCommandeFournisseurDto, i: number) {
    const q = Number(this.quantiteCtrls[i].value || 0);
    if (!this.id || !l.id || !q) return;
    this.api.updateQuantite(this.id, l.id, q).subscribe({ next: () => { this.message = 'Quantité mise à jour'; this.loadAll(); }, error: () => this.error = 'Échec mise à jour quantité' });
  }

  applyArticle(l: LigneCommandeFournisseurDto, i: number) {
    const art = Number(this.articleCtrls[i].value || 0);
    if (!this.id || !l.id || !art) return;
    this.api.updateArticle(this.id, l.id, art).subscribe({ next: () => { this.message = 'Article changé'; this.loadAll(); }, error: () => this.error = 'Échec changement article' });
  }

  deleteLigne(l: LigneCommandeFournisseurDto) {
    if (!this.id || !l.id) return;
    if (!confirm('Supprimer cette ligne ?')) return;
    this.api.deleteArticle(this.id, l.id).subscribe({ next: () => { this.message = 'Ligne supprimée'; this.loadAll(); }, error: () => this.error = 'Échec suppression' });
  }
}
