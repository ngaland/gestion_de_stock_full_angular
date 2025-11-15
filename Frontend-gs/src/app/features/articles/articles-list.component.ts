import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ArticleService } from '../../core/services/article.service';
import { CategoryService } from '../../core/services/category.service';
import { ArticleDto } from '../../models/article.models';
import { CategoryDto } from '../../models/category.models';
import { LigneVenteDto } from '../../models/ligne-vente.models';
import { LigneCommandeClientDto } from '../../models/ligne-commande-client.models';
import { LigneCommandeFournisseurDto } from '../../models/ligne-commande-fournisseur.models';
import { AuthService } from '../../core/services/auth.service';
import { PhotoService } from '../../core/services/photo.service';

@Component({
  selector: 'app-articles-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section>
    <div class="flex items-center justify-between mb-6">
  <h2 class="text-xl font-bold text-red-900">Articles</h2>
  <button
    (click)="startCreate()"
    class="px-4 py-2 rounded-lg bg-red-600 bg-red-600/80 text-white font-semibold
           shadow-md transition duration-300 hover:bg-red-600/100 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500"
  >
    Nouvel article
  </button>
</div>


      <div class="bg-white border rounded-xl shadow-md p-6 mb-6">
  <form [formGroup]="searchForm" class="grid grid-cols-1 md:grid-cols-3 gap-6">
    <div>
      <label class="block text-sm font-semibold text-red-700 select-none mb-1">Rechercher par code</label>
      <div class="mt-1 flex gap-3">
        <input
          formControlName="code"
          type="text"
          placeholder="Code article"
          class="block w-full rounded-lg border border-red-300 bg-red-50/30 text-red-900 shadow-sm
                 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
        />
        <button
          type="button"
          (click)="searchByCode()"
          class="px-4 py-2 rounded-lg border border-red-400 text-red-700 font-semibold
                 hover:bg-red-100 hover:border-red-500 transition"
        >
          Chercher
        </button>
      </div>
    </div>
    <div>
      <label class="block text-sm font-semibold text-red-700 select-none mb-1">Filtrer par catégorie</label>
      <div class="mt-1 flex gap-3">
        <select
          formControlName="categoryId"
          class="block w-full rounded-lg border border-red-300 bg-red-50/30 text-red-900 shadow-sm
                 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
        >
          <option [ngValue]="undefined" class="text-red-700/70">Toutes</option>
          <option *ngFor="let c of categories" [ngValue]="c.id" class="text-red-900">
            {{ c.designation }}
          </option>
        </select>
        <button
          type="button"
          (click)="filterByCategory()"
          class="px-4 py-2 rounded-lg border border-red-400 text-red-700 font-semibold
                 hover:bg-red-100 hover:border-red-500 transition"
        >
          Filtrer
        </button>
      </div>
    </div>
    <div class="flex items-end">
      <button
        type="button"
        (click)="resetFilters()"
        class="w-full md:w-auto px-6 py-2 rounded-lg border border-red-400 text-red-700 font-semibold
               hover:bg-red-100 hover:border-red-500 transition"
      >
        Réinitialiser
      </button>
    </div>
  </form>
</div>
<div class="overflow-x-auto bg-white border rounded-xl shadow-md">
  <table class="min-w-full text-left text-sm font-semibold text-red-900">
    <thead class="bg-red-50/40 border-b border-red-200">
      <tr>
        <th class="px-5 py-4">Photo</th>
        <th class="px-5 py-4">Code</th>
        <th class="px-5 py-4">Désignation</th>
        <th class="px-5 py-4">Prix HT</th>
        <th class="px-5 py-4">TVA</th>
        <th class="px-5 py-4">Prix TTC</th>
        <th class="px-5 py-4">Catégorie</th>
        <th class="px-5 py-4 w-44">Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let a of articles" class="border-t border-red-100 hover:bg-red-50/30 transition-colors duration-200">
        <td class="px-5 py-3 align-middle">
          <div class="flex items-center gap-3">
            <img
              *ngIf="a.photo; else noPhotoA"
              [src]="a.photo"
              alt="photo"
              class="h-12 w-12 rounded-lg object-cover border border-red-200"
            />
            <ng-template #noPhotoA>
              <div class="h-12 w-12 rounded-lg bg-red-50/40 border border-red-200 flex items-center justify-center text-red-300 font-bold">—</div>
            </ng-template>
          </div>
        </td>
        <td class="px-5 py-3 align-middle">{{ a.codeArticle }}</td>
        <td class="px-5 py-3 align-middle">{{ a.designation }}</td>
        <td class="px-5 py-3 align-middle">{{ a.prixUnitaireHt }}</td>
        <td class="px-5 py-3 align-middle">{{ a.tauxTva }}</td>
        <td class="px-5 py-3 align-middle">{{ a.prixUnitaireTtc }}</td>
        <td class="px-5 py-3 align-middle">{{ a.category?.designation }}</td>
        <td class="px-5 py-3 align-middle space-x-3">
          <button
            (click)="startEdit(a)"
            class="inline-flex items-center justify-center w-32 px-3 py-2 rounded-lg border border-orange-400 text-orange-700 bg-white font-semibold
                   hover:bg-orange-600 hover:text-white transition-colors duration-200"
          >
            Éditer
          </button>
          <button
            (click)="remove(a)"
            class="inline-flex items-center justify-center w-32 px-3 py-2 rounded-lg border border-red-500 text-red-600 bg-white font-semibold
                   hover:bg-red-600 hover:text-white transition-colors duration-200"
          >
            Supprimer
          </button>
          <button
            (click)="showHistory(a)"
            class="inline-flex items-center justify-center w-32 px-3 py-2 rounded-lg border border-blue-400 text-blue-700 bg-white font-semibold
                   hover:bg-blue-600 hover:text-white transition-colors duration-200"
          >
            Historique
          </button>
        </td>
      </tr>
      <tr *ngIf="articles.length === 0" class="border-t border-red-100">
        <td colspan="8" class="px-5 py-6 text-center text-red-400 italic">Aucun article.</td>
      </tr>
    </tbody>
  </table>
</div>


      <div *ngIf="selectedArticle" class="mt-6 space-y-6">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-semibold">Historique: {{ selectedArticle?.codeArticle }} - {{ selectedArticle?.designation }}</h3>
          <button (click)="closeHistory()" class="px-3 py-1.5 rounded-md border hover:bg-gray-50">Fermer</button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="bg-white border rounded-xl shadow-sm overflow-hidden">
            <div class="px-4 py-2 border-b font-medium">Ventes</div>
            <table class="min-w-full text-left text-sm">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-3 py-2">Quantité</th>
                  <th class="px-3 py-2">PU</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let l of ventesHistory" class="border-t">
                  <td class="px-3 py-2">{{ l.quantite }}</td>
                  <td class="px-3 py-2">{{ l.prixUnitaire }}</td>
                </tr>
                <tr *ngIf="ventesHistory.length === 0" class="border-t">
                  <td colspan="2" class="px-3 py-4 text-center text-gray-500">Aucune vente</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="bg-white border rounded-xl shadow-sm overflow-hidden">
            <div class="px-4 py-2 border-b font-medium">Cmd Clients</div>
            <table class="min-w-full text-left text-sm">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-3 py-2">Quantité</th>
                  <th class="px-3 py-2">PU</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let l of cmdClientHistory" class="border-t">
                  <td class="px-3 py-2">{{ l.quantite }}</td>
                  <td class="px-3 py-2">{{ l.prixUnitaire }}</td>
                </tr>
                <tr *ngIf="cmdClientHistory.length === 0" class="border-t">
                  <td colspan="2" class="px-3 py-4 text-center text-gray-500">Aucune ligne</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="bg-white border rounded-xl shadow-sm overflow-hidden">
            <div class="px-4 py-2 border-b font-medium">Cmd Fournisseurs</div>
            <table class="min-w-full text-left text-sm">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-3 py-2">Quantité</th>
                  <th class="px-3 py-2">PU</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let l of cmdFournisseurHistory" class="border-t">
                  <td class="px-3 py-2">{{ l.quantite }}</td>
                  <td class="px-3 py-2">{{ l.prixUnitaire }}</td>
                </tr>
                <tr *ngIf="cmdFournisseurHistory.length === 0" class="border-t">
                  <td colspan="2" class="px-3 py-4 text-center text-gray-500">Aucune ligne</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div *ngIf="editing" class="mt-6 bg-white border rounded-xl shadow-md p-6">
  <h3 class="font-bold mb-5 text-orange-700 text-lg">{{ form.value.id ? 'Modifier' : 'Créer' }} un article</h3>
  <form [formGroup]="form" (ngSubmit)="save()" class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <input type="hidden" formControlName="id" />
    <div>
      <label for="codeArticle" class="block text-sm font-semibold text-orange-600 select-none mb-1">
        Code <span class="text-orange-500">*</span>
      </label>
      <input
        id="codeArticle"
        formControlName="codeArticle"
        type="text"
        class="mt-1 block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900
               shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
      />
      <div class="mt-1 text-sm text-orange-600" *ngIf="form.get('codeArticle')?.touched && form.get('codeArticle')?.invalid">
        <span *ngIf="form.get('codeArticle')?.errors?.['required']">Code requis.</span>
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
    <div>
      <label for="prixUnitaireHt" class="block text-sm font-semibold text-orange-600 select-none mb-1">Prix HT</label>
      <input
        id="prixUnitaireHt"
        formControlName="prixUnitaireHt"
        type="number"
        step="0.01"
        class="mt-1 block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900
               shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
      />
      <div class="mt-1 text-sm text-orange-600" *ngIf="form.get('prixUnitaireHt')?.touched && form.get('prixUnitaireHt')?.invalid">
        <span *ngIf="form.get('prixUnitaireHt')?.errors?.['required']">Prix HT requis.</span>
        <span *ngIf="form.get('prixUnitaireHt')?.errors?.['min']">Doit être ≥ 0.</span>
      </div>
    </div>
    <div>
      <label for="tauxTva" class="block text-sm font-semibold text-orange-600 select-none mb-1">TVA</label>
      <input
        id="tauxTva"
        formControlName="tauxTva"
        type="number"
        step="0.01"
        class="mt-1 block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900
               shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
      />
      <div class="mt-1 text-sm text-orange-600" *ngIf="form.get('tauxTva')?.touched && form.get('tauxTva')?.invalid">
        <span *ngIf="form.get('tauxTva')?.errors?.['required']">TVA requise.</span>
        <span *ngIf="form.get('tauxTva')?.errors?.['min']">Doit être ≥ 0.</span>
      </div>
    </div>
    <div>
      <label for="prixUnitaireTtc" class="block text-sm font-semibold text-orange-600 select-none mb-1">Prix TTC</label>
      <input
        id="prixUnitaireTtc"
        formControlName="prixUnitaireTtc"
        type="number"
        step="0.01"
        [readonly]="true"
        class="mt-1 block w-full rounded-lg border border-orange-200 bg-beige-50 placeholder-orange-300 text-orange-900 shadow-sm
               focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
      />
      <div class="mt-1 text-xs text-orange-500 italic">Calculé automatiquement: HT × (1 + TVA/100)</div>
      <div class="mt-1 text-sm text-orange-600" *ngIf="form.get('prixUnitaireTtc')?.touched && form.get('prixUnitaireTtc')?.invalid">
        <span *ngIf="form.get('prixUnitaireTtc')?.errors?.['required']">Prix TTC requis.</span>
        <span *ngIf="form.get('prixUnitaireTtc')?.errors?.['min']">Doit être ≥ 0.</span>
      </div>
    </div>
    <div>
      <label for="categoryId" class="block text-sm font-semibold text-orange-600 select-none mb-1">
        Catégorie <span class="text-orange-500">*</span>
      </label>
      <select
        id="categoryId"
        [value]="form.value.categoryId"
        (change)="onCategoryChange($event)"
        class="mt-1 block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900
               shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
      >
        <option [value]="null" class="text-orange-700/70">--</option>
        <option *ngFor="let c of categories" [value]="c.id" class="text-orange-900">{{ c.designation }}</option>
      </select>
      <div class="mt-1 text-sm text-orange-600" *ngIf="form.get('categoryId')?.touched && form.get('categoryId')?.invalid">
        <span *ngIf="form.get('categoryId')?.errors?.['required']">Catégorie requise.</span>
      </div>
    </div>

    <div class="md:col-span-2">
      <label class="block text-sm font-semibold text-orange-600 select-none mb-1">Photo</label>
      <input
        type="file"
        accept="image/*"
        (change)="onArticleFormPhotoChange($event)"
        class="mt-1 block w-full text-sm text-orange-900"
      />
      <div class="mt-1 text-xs text-orange-500 italic">Optionnelle. Sera téléversée après l'enregistrement.</div>
    </div>

    <div class="md:col-span-2 flex items-center gap-4 mt-4">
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
export class ArticlesListComponent {
  private api = inject(ArticleService);
  private categoriesApi = inject(CategoryService);
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private photoApi = inject(PhotoService);

  categories: CategoryDto[] = [];
  articles: ArticleDto[] = [];
  searchForm = this.fb.group({ code: [''], categoryId: [undefined as number | undefined] });
  editing = false;
  saving = false;
  error: string | null = null;
  articlePhotoFile: File | null = null;

  selectedArticle: ArticleDto | null = null;
  ventesHistory: LigneVenteDto[] = [];
  cmdClientHistory: LigneCommandeClientDto[] = [];
  cmdFournisseurHistory: LigneCommandeFournisseurDto[] = [];

  form = this.fb.group({
    id: [undefined as number | undefined],
    codeArticle: ['', [Validators.required]],
    designation: ['', [Validators.required]],
    prixUnitaireHt: [0 as number | undefined, [Validators.required, Validators.min(0)]],
    tauxTva: [0 as number | undefined, [Validators.required, Validators.min(0)]],
    prixUnitaireTtc: [0 as number | undefined, [Validators.required, Validators.min(0)]],
    categoryId: [undefined as number | undefined, [Validators.required]]
  });

  constructor() {
    this.load();
    this.categoriesApi.findAll().subscribe({ next: (data) => this.categories = data || [] });
    this.form.get('prixUnitaireHt')?.valueChanges.subscribe(() => this.computeTtc());
    this.form.get('tauxTva')?.valueChanges.subscribe(() => this.computeTtc());
  }

  load() {
    this.api.findAll().subscribe({
      next: (data) => this.articles = data || [],
      error: (err) => this.error = err?.error?.message || 'Chargement impossible'
    });
  }

  searchByCode() {
    const code = (this.searchForm.value.code || '').trim();
    if (!code) { this.load(); return; }
    this.api.findByCode(code).subscribe({
      next: (a) => this.articles = a ? [a] : [],
      error: () => this.articles = []
    });
  }

  filterByCategory() {
    const id = this.searchForm.value.categoryId as number | undefined;
    if (!id) { this.load(); return; }
    this.api.findAllByCategory(id).subscribe({
      next: (list) => this.articles = list || [],
      error: () => this.articles = []
    });
  }

  resetFilters() {
    this.searchForm.reset({ code: '', categoryId: undefined });
    this.load();
  }

  startCreate() {
    this.form.reset({ id: undefined, codeArticle: '', designation: '', prixUnitaireHt: undefined, tauxTva: undefined, prixUnitaireTtc: undefined, categoryId: undefined });
    this.articlePhotoFile = null;
    this.editing = true;
  }

  startEdit(a: ArticleDto) {
    this.form.patchValue({
      id: a.id,
      codeArticle: a.codeArticle || '',
      designation: a.designation || '',
      prixUnitaireHt: a.prixUnitaireHt as any,
      tauxTva: a.tauxTva as any,
      prixUnitaireTtc: a.prixUnitaireTtc as any,
      categoryId: a.category?.id as any
    });
    this.computeTtc();
    this.editing = true;
    this.articlePhotoFile = null;
  }

  onCategoryChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    const id = value ? Number(value) : undefined;
    this.form.patchValue({ categoryId: id });
  }

  cancel() {
    this.editing = false;
    this.error = null;
  }

  save() {
    if (this.form.invalid) return;
    this.saving = true;
    this.error = null;
    const v = this.form.value;
    const dto: ArticleDto = {
      id: v.id as any,
      codeArticle: v.codeArticle!,
      designation: v.designation!,
      prixUnitaireHt: v.prixUnitaireHt as any,
      tauxTva: v.tauxTva as any,
      prixUnitaireTtc: v.prixUnitaireTtc as any,
      idEntreprise: this.auth.getEntrepriseId() ?? undefined,
      category: v.categoryId ? { id: v.categoryId } as any : undefined
    };
    this.api.save(dto).subscribe({
      next: (saved) => {
        const finalize = () => { this.saving = false; this.editing = false; this.load(); this.articlePhotoFile = null; };
        if (this.articlePhotoFile && saved?.id) {
          const title = dto.codeArticle || dto.designation || 'article';
          this.photoApi.upload('article', saved.id!, this.articlePhotoFile, title!).subscribe({ next: finalize, error: finalize });
        } else {
          finalize();
        }
      },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Erreur enregistrement'; }
    });
  }

  remove(a: ArticleDto) {
    if (!a.id) return;
    if (!confirm('Supprimer cet article ?')) return;
    this.api.delete(a.id).subscribe({
      next: () => this.load(),
      error: (err) => this.error = err?.error?.message || 'Suppression impossible'
    });
  }

  showHistory(a: ArticleDto) {
    if (!a.id) return;
    this.selectedArticle = a;
    this.ventesHistory = [];
    this.cmdClientHistory = [];
    this.cmdFournisseurHistory = [];
    this.api.historiqueVentes(a.id).subscribe({ next: (d) => this.ventesHistory = d || [] });
    this.api.historiqueCommandeClient(a.id).subscribe({ next: (d) => this.cmdClientHistory = d || [] });
    this.api.historiqueCommandeFournisseur(a.id).subscribe({ next: (d) => this.cmdFournisseurHistory = d || [] });
  }

  closeHistory() {
    this.selectedArticle = null;
    this.ventesHistory = [];
    this.cmdClientHistory = [];
    this.cmdFournisseurHistory = [];
  }

  private computeTtc() {
    const ht = Number(this.form.get('prixUnitaireHt')?.value ?? 0);
    const tva = Number(this.form.get('tauxTva')?.value ?? 0);
    if (Number.isFinite(ht) && Number.isFinite(tva)) {
      const ttc = +(ht * (1 + (tva / 100))).toFixed(2);
      this.form.patchValue({ prixUnitaireTtc: ttc }, { emitEvent: false });
    }
  }

  onArticleFormPhotoChange(e: Event) {
    const input = e.target as HTMLInputElement;
    this.articlePhotoFile = input.files && input.files.length ? input.files[0] : null;
  }
}
