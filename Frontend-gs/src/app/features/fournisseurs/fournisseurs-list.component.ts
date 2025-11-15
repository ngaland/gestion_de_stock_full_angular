import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { FournisseurService } from '../../core/services/fournisseur.service';
import { FournisseurDto } from '../../models/fournisseur.models';
import { AuthService } from '../../core/services/auth.service';
import { PhotoService } from '../../core/services/photo.service';

@Component({
  selector: 'app-fournisseurs-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section>
    <div class="flex items-center justify-between mb-6">
  <h2 class="text-xl font-bold text-green-900">Fournisseurs</h2>
  <button
    (click)="startCreate()"
    class="px-4 py-2 rounded-lg bg-green-700 bg-opacity-80 text-white font-semibold
           shadow-md transition duration-300 hover:bg-opacity-100 focus:outline-none focus:ring-2 focus:ring-green-500"
  >
    Nouveau fournisseur
  </button>
</div>

<div class="overflow-x-auto bg-beige-50 border border-green-200 rounded-xl shadow-lg">
  <table class="min-w-full text-left text-sm font-semibold text-green-900">
    <thead class="bg-green-100 bg-opacity-40 border-b border-green-300">
      <tr>
        <th class="px-6 py-4">Photo</th>
        <th class="px-6 py-4">Nom</th>
        <th class="px-6 py-4">Prénom</th>
        <th class="px-6 py-4">Email</th>
        <th class="px-6 py-4">Téléphone</th>
        <th class="px-6 py-4 w-44">Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr
        *ngFor="let f of fournisseurs"
        class="border-t border-green-200 hover:bg-green-100 hover:bg-opacity-30 transition-colors duration-200"
      >
        <td class="px-6 py-4 align-middle">
          <div class="flex items-center gap-3">
            <img
              *ngIf="f.photo; else noPhotoF"
              [src]="f.photo"
              alt="photo"
              class="h-12 w-12 rounded-lg object-cover border border-green-300"
            />
            <ng-template #noPhotoF>
              <div
                class="h-12 w-12 rounded-lg bg-green-50 border border-green-300 flex items-center justify-center text-green-400 font-semibold"
              >
                —
              </div>
            </ng-template>
          </div>
        </td>
        <td class="px-6 py-4 align-middle">{{ f.nom }}</td>
        <td class="px-6 py-4 align-middle">{{ f.prenom }}</td>
        <td class="px-6 py-4 align-middle">{{ f.mail }}</td>
        <td class="px-6 py-4 align-middle">{{ f.numTel }}</td>
        <td class="px-6 py-4 align-middle space-x-3">
          <button
            (click)="startEdit(f)"
            class="inline-flex items-center justify-center w-32 px-3 py-2 rounded-lg border border-orange-400 text-orange-700 bg-white font-semibold
                   hover:bg-orange-600 hover:text-white transition-colors duration-200"
          >
            Éditer
          </button>
          <button
            (click)="remove(f)"
            class="inline-flex items-center justify-center w-32 px-3 py-2 rounded-lg border border-red-500 text-red-600 bg-white font-semibold
                   hover:bg-red-600 hover:text-white transition-colors duration-200"
          >
            Supprimer
          </button>
        </td>
      </tr>
      <tr *ngIf="fournisseurs.length === 0" class="border-t border-green-200">
        <td colspan="6" class="px-6 py-8 text-center text-green-600 italic">
          Aucun fournisseur.
        </td>
      </tr>
    </tbody>
  </table>
</div>

      <div *ngIf="editing" class="mt-6 bg-white border rounded-xl shadow-md p-6">
  <h3 class="font-bold mb-5 text-orange-700 text-lg">{{ form.value.id ? 'Modifier' : 'Créer' }} un fournisseur</h3>
  <form [formGroup]="form" (ngSubmit)="save()" class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <input type="hidden" formControlName="id" />
    <div>
      <label for="nom" class="block text-sm font-semibold text-orange-600 select-none mb-1">
        Nom <span class="text-orange-500">*</span>
      </label>
      <input
        id="nom"
        formControlName="nom"
        type="text"
        class="mt-1 block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900
               shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
      />
      <div class="mt-1 text-sm text-orange-600" *ngIf="form.get('nom')?.touched && form.get('nom')?.invalid">
        <span *ngIf="form.get('nom')?.errors?.['required']">Nom requis.</span>
      </div>
    </div>
    <div>
      <label for="prenom" class="block text-sm font-semibold text-orange-600 select-none mb-1">Prénom</label>
      <input
        id="prenom"
        formControlName="prenom"
        type="text"
        class="mt-1 block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900
               shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
      />
    </div>
    <div>
      <label for="mail" class="block text-sm font-semibold text-orange-600 select-none mb-1">Email</label>
      <input
        id="mail"
        formControlName="mail"
        type="email"
        class="mt-1 block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900
               shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
      />
    </div>
    <div>
      <label for="numTel" class="block text-sm font-semibold text-orange-600 select-none mb-1">Téléphone</label>
      <input
        id="numTel"
        formControlName="numTel"
        type="tel"
        class="mt-1 block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900
               shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
      />
    </div>

    <div class="md:col-span-2">
      <label class="block text-sm font-semibold text-orange-600 select-none mb-1">Adresse</label>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-1">
        <input
          placeholder="Adresse 1"
          formControlName="adresse1"
          class="block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900
                 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
        />
        <input
          placeholder="Adresse 2"
          formControlName="adresse2"
          class="block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900
                 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
        />
        <input
          placeholder="Ville"
          formControlName="ville"
          class="block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900
                 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
        />
        <input
          placeholder="Code postal"
          formControlName="codePostale"
          class="block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900
                 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
        />
        <input
          placeholder="Pays"
          formControlName="pays"
          class="block w-full rounded-lg border border-orange-300 bg-orange-50 placeholder-orange-300 text-orange-900 md:col-span-2
                 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
        />
      </div>
    </div>

    <div class="md:col-span-2">
      <label class="block text-sm font-semibold text-orange-600 select-none mb-1">Photo</label>
      <input
        type="file"
        accept="image/*"
        (change)="onFournisseurFormPhotoChange($event)"
        class="mt-1 block w-full text-sm text-orange-900"
      />
      <div class="mt-1 text-xs text-orange-500 italic">Optionnelle. Sera téléversée après l'enregistrement.</div>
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
export class FournisseursListComponent {
  private api = inject(FournisseurService);
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private photoApi = inject(PhotoService);

  fournisseurs: FournisseurDto[] = [];
  editing = false;
  saving = false;
  error: string | null = null;
  fournisseurPhotoFile: File | null = null;

  form = this.fb.group({
    id: [undefined as number | undefined],
    nom: ['', [Validators.required]],
    prenom: [''],
    mail: [''],
    numTel: [''],
    adresse1: [''],
    adresse2: [''],
    ville: [''],
    codePostale: [''],
    pays: ['']
  });

  constructor() { this.load(); }

  load() {
    this.api.findAll().subscribe({
      next: (data) => this.fournisseurs = data || [],
      error: (err) => this.error = err?.error?.message || 'Chargement impossible'
    });
  }

  startCreate() {
    this.form.reset({ id: undefined, nom: '', prenom: '', mail: '', numTel: '', adresse1: '', adresse2: '', ville: '', codePostale: '', pays: '' });
    this.fournisseurPhotoFile = null;
    this.editing = true;
  }

  startEdit(f: FournisseurDto) {
    this.form.patchValue({
      id: f.id,
      nom: f.nom || '',
      prenom: f.prenom || '',
      mail: f.mail || '',
      numTel: f.numTel || '',
      adresse1: f.adresse?.adresse1 || '',
      adresse2: f.adresse?.adresse2 || '',
      ville: f.adresse?.ville || '',
      codePostale: f.adresse?.codePostale || '',
      pays: f.adresse?.pays || ''
    });
    this.editing = true;
  }

  cancel() { this.editing = false; this.error = null; }

  save() {
    if (this.form.invalid) return;
    this.saving = true; this.error = null;
    const v = this.form.value;
    const dto: FournisseurDto = {
      id: v.id as any,
      nom: v.nom!, prenom: v.prenom || undefined,
      mail: v.mail || undefined, numTel: v.numTel || undefined,
      adresse: {
        adresse1: v.adresse1 || undefined,
        adresse2: v.adresse2 || undefined,
        ville: v.ville || undefined,
        codePostale: v.codePostale || undefined,
        pays: v.pays || undefined,
      },
      idEntreprise: this.auth.getEntrepriseId() ?? undefined
    };
    this.api.save(dto).subscribe({
      next: (saved) => {
        const finalize = () => { this.saving = false; this.editing = false; this.load(); this.fournisseurPhotoFile = null; };
        if (this.fournisseurPhotoFile && saved?.id) {
          const title = `${dto.nom || ''} ${dto.prenom || ''}`.trim() || 'fournisseur';
          this.photoApi.upload('fournisseur', saved.id!, this.fournisseurPhotoFile, title).subscribe({ next: finalize, error: finalize });
        } else {
          finalize();
        }
      },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Erreur enregistrement'; }
    });
  }

  remove(f: FournisseurDto) {
    if (!f.id) return;
    if (!confirm('Supprimer ce fournisseur ?')) return;
    this.api.delete(f.id).subscribe({
      next: () => this.load(),
      error: (err) => this.error = err?.error?.message || 'Suppression impossible'
    });
  }

  onFournisseurFormPhotoChange(e: Event) {
    const input = e.target as HTMLInputElement;
    this.fournisseurPhotoFile = input.files && input.files.length ? input.files[0] : null;
  }
}
