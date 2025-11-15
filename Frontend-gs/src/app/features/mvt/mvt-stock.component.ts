import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MvtStkService, MvtStkDto } from '../../core/services/mvtstk.service';
import { AuthService } from '../../core/services/auth.service';
import { ArticleService } from '../../core/services/article.service';
import { ArticleDto } from '../../models/article.models';

@Component({
  selector: 'app-mvt-stock',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section>
    <h2 class="text-xl font-bold mb-6 text-gray-800">Mouvements de stock</h2>

<form
  [formGroup]="queryForm"
  (ngSubmit)="load()"
  class="flex items-end gap-4 mb-6"
>
  <div>
    <label for="articleId" class="block text-sm font-semibold text-gray-700 select-none mb-1">Article</label>
    <select
      id="articleId"
      formControlName="articleId"
      class="mt-1 block w-64 rounded-lg border border-gray-300 bg-beige-50 text-gray-900 shadow-sm
             focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition"
    >
      <option [ngValue]="0" disabled>-- Sélectionner un article --</option>
      <option *ngFor="let a of articles" [ngValue]="a.id">{{ a.codeArticle }} - {{ a.designation }}</option>
    </select>
  </div>
  <button
    class="px-4 py-2 rounded-lg bg-gray-700 text-white font-semibold shadow-md
           hover:bg-gray-600 transition"
  >
    Charger
  </button>
</form>

<div class="mb-4 text-sm text-gray-800">
  Stock réel: <span class="font-semibold">{{ stock }}</span>
</div>

<div class="overflow-x-auto bg-beige-50 border border-gray-300 rounded-xl shadow-md mb-8">
  <table class="min-w-full text-left text-sm font-semibold text-gray-800">
    <thead class="bg-gray-100 border-b border-gray-300">
      <tr>
        <th class="px-6 py-4">Date</th>
        <th class="px-6 py-4">Type</th>
        <th class="px-6 py-4">Quantité</th>
        <th class="px-6 py-4">Source</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let m of mouvements" class="border-t border-gray-200 hover:bg-gray-100 transition-colors duration-200">
        <td class="px-6 py-4">{{ m.dateMvt }}</td>
        <td class="px-6 py-4">{{ m.typeMvt }}</td>
        <td class="px-6 py-4">{{ m.quantite }}</td>
        <td class="px-6 py-4">{{ m.sourceMvt }}</td>
      </tr>
      <tr *ngIf="mouvements.length === 0" class="border-t border-gray-200">
        <td colspan="4" class="px-6 py-8 text-center text-gray-500 italic">
          Aucun mouvement.
        </td>
      </tr>
    </tbody>
  </table>
</div>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
  <form
    [formGroup]="entreeForm"
    (ngSubmit)="doEntree()"
    class="bg-beige-50 border border-gray-300 rounded-xl shadow-md p-6"
  >
    <h3 class="font-semibold mb-4 text-gray-800">Entrée</h3>
    <div>
      <label class="block text-sm font-semibold text-gray-700 select-none mb-1">Quantité</label>
      <input
        type="number"
        formControlName="quantite"
        class="mt-1 block w-full rounded-lg border border-gray-300 bg-white text-gray-900 shadow-sm
               focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition"
      />
    </div>
    <button
      [disabled]="entreeForm.invalid"
      class="mt-4 px-4 py-2 rounded-lg bg-gray-700 text-white font-semibold shadow-md
             hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
    >
      Valider
    </button>
  </form>

  <form
    [formGroup]="sortieForm"
    (ngSubmit)="doSortie()"
    class="bg-beige-50 border border-gray-300 rounded-xl shadow-md p-6"
  >
    <h3 class="font-semibold mb-4 text-gray-800">Sortie</h3>
    <div>
      <label class="block text-sm font-semibold text-gray-700 select-none mb-1">Quantité</label>
      <input
        type="number"
        formControlName="quantite"
        class="mt-1 block w-full rounded-lg border border-gray-300 bg-white text-gray-900 shadow-sm
               focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition"
      />
    </div>
    <button
      [disabled]="sortieForm.invalid"
      class="mt-4 px-4 py-2 rounded-lg bg-gray-700 text-white font-semibold shadow-md
             hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
    >
      Valider
    </button>
  </form>

  <form
    [formGroup]="correctionForm"
    (ngSubmit)="doCorrection()"
    class="bg-beige-50 border border-gray-300 rounded-xl shadow-md p-6"
  >
    <h3 class="font-semibold mb-4 text-gray-800">Correction</h3>
    <div>
      <label class="block text-sm font-semibold text-gray-700 select-none mb-1">Quantité (+/-)</label>
      <input
        type="number"
        formControlName="quantite"
        class="mt-1 block w-full rounded-lg border border-gray-300 bg-white text-gray-900 shadow-sm
               focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition"
      />
    </div>
    <button
      [disabled]="correctionForm.invalid"
      class="mt-4 px-4 py-2 rounded-lg bg-gray-700 text-white font-semibold shadow-md
             hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
    >
      Valider
    </button>
  </form>
</div>

<p *ngIf="error" class="mt-6 text-sm text-red-600 font-semibold">{{ error }}</p>

    </section>
  `
})
export class MvtStockComponent {
  private api = inject(MvtStkService);
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private articleService = inject(ArticleService);

  queryForm = this.fb.group({ articleId: [0, [Validators.required]] });
  entreeForm = this.fb.group({ quantite: [0, [Validators.required, Validators.min(0.000001)]] });
  sortieForm = this.fb.group({ quantite: [0, [Validators.required, Validators.min(0.000001)]] });
  correctionForm = this.fb.group({ quantite: [0, [Validators.required]] });

  mouvements: MvtStkDto[] = [];
  stock: number | null = null;
  error: string | null = null;
  articles: ArticleDto[] = [];

  constructor() { this.loadArticles(); }

  load() {
    this.error = null;
    const id = Number(this.queryForm.value.articleId || 0);
    if (!id) { this.mouvements = []; this.stock = null; return; }
    this.api.stockReelArticle(id).subscribe({ next: (s) => this.stock = s, error: (e) => this.error = e?.error?.message || 'Erreur stock' });
    this.api.mvtStkArticle(id).subscribe({ next: (list) => this.mouvements = list || [], error: (e) => this.error = e?.error?.message || 'Erreur liste' });
  }

  private loadArticles() {
    this.articleService.findAll().subscribe({
      next: (list) => this.articles = list || [],
      error: () => this.articles = []
    });
  }

  doEntree() {
    const id = Number(this.queryForm.value.articleId || 0);
    if (!id || this.entreeForm.invalid) return;
    const dto: MvtStkDto = {
      article: { id },
      quantite: Number(this.entreeForm.value.quantite || 0),
      typeMvt: 'ENTREE',
      dateMvt: new Date().toISOString(),
      idEntreprise: this.auth.getEntrepriseId() ?? undefined
    } as any;
    this.api.entree(dto).subscribe({ next: () => this.load(), error: (e) => this.error = e?.error?.message || 'Erreur entrée' });
  }

  doSortie() {
    const id = Number(this.queryForm.value.articleId || 0);
    if (!id || this.sortieForm.invalid) return;
    const dto: MvtStkDto = {
      article: { id },
      quantite: Number(this.sortieForm.value.quantite || 0),
      typeMvt: 'SORTIE',
      dateMvt: new Date().toISOString(),
      idEntreprise: this.auth.getEntrepriseId() ?? undefined
    } as any;
    this.api.sortie(dto).subscribe({ next: () => this.load(), error: (e) => this.error = e?.error?.message || 'Erreur sortie' });
  }

  doCorrection() {
    const id = Number(this.queryForm.value.articleId || 0);
    if (!id || this.correctionForm.invalid) return;
    const q = Number(this.correctionForm.value.quantite || 0);
    const dto: MvtStkDto = {
      article: { id },
      quantite: Math.abs(q),
      typeMvt: q >= 0 ? 'CORRECTION_POS' : 'CORRECTION_NEG',
      dateMvt: new Date().toISOString(),
      idEntreprise: this.auth.getEntrepriseId() ?? undefined
    } as any;
    const call = q >= 0 ? this.api.correctionPos(dto) : this.api.correctionNeg(dto);
    call.subscribe({ next: () => this.load(), error: (e) => this.error = e?.error?.message || 'Erreur correction' });
  }
}
