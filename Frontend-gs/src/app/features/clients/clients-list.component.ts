import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ClientService } from '../../core/services/client.service';
import { ClientDto } from '../../models/client.models';
import { AuthService } from '../../core/services/auth.service';
import { PhotoService } from '../../core/services/photo.service';

@Component({
  selector: 'app-clients-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section>
    <div class="flex items-center justify-between mb-6">
  <h2 class="text-xl font-bold text-sky-800">Clients</h2>
  <button
    (click)="startCreate()"
    class="px-4 py-2 rounded-lg bg-sky-600 bg-opacity-80 text-white font-semibold
           shadow-md transition duration-300 hover:bg-opacity-100 focus:outline-none focus:ring-2 focus:ring-sky-400"
  >
    Nouveau client
  </button>
</div>

<div class="overflow-x-auto bg-beige-50 border border-sky-200 rounded-xl shadow-lg">
  <table class="min-w-full text-left text-sm font-semibold text-sky-900">
    <thead class="bg-sky-100 bg-opacity-50 border-b border-sky-300">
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
        *ngFor="let c of clients"
        class="border-t border-sky-200 hover:bg-sky-100 hover:bg-opacity-30 transition-colors duration-200"
      >
        <td class="px-6 py-4 align-middle">
          <div class="flex items-center gap-3">
            <img
              *ngIf="c.photo; else noPhotoC"
              [src]="c.photo"
              alt="photo"
              class="h-12 w-12 rounded-lg object-cover border border-sky-300"
            />
            <ng-template #noPhotoC>
              <div
                class="h-12 w-12 rounded-lg bg-sky-50 border border-sky-300 flex items-center justify-center text-sky-400 font-semibold"
              >
                —
              </div>
            </ng-template>
          </div>
        </td>
        <td class="px-6 py-4 align-middle">{{ c.nom }}</td>
        <td class="px-6 py-4 align-middle">{{ c.prenom }}</td>
        <td class="px-6 py-4 align-middle">{{ c.mail }}</td>
        <td class="px-6 py-4 align-middle">{{ c.numTel }}</td>
        <td class="px-6 py-4 align-middle space-x-3">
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
      <tr *ngIf="clients.length === 0" class="border-t border-sky-200">
        <td colspan="6" class="px-6 py-8 text-center text-sky-500 italic">
          Aucun client.
        </td>
      </tr>
    </tbody>
  </table>
</div>

      <div *ngIf="editing" class="mt-6 bg-white border rounded-xl shadow-md p-6">
  <h3 class="font-bold mb-5 text-orange-700 text-lg">{{ form.value.id ? 'Modifier' : 'Créer' }} un client</h3>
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
        (change)="onClientFormPhotoChange($event)"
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
export class ClientsListComponent {
  private api = inject(ClientService);
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private photoApi = inject(PhotoService);

  clients: ClientDto[] = [];
  editing = false;
  saving = false;
  error: string | null = null;
  clientPhotoFile: File | null = null;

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
      next: (data) => this.clients = data || [],
      error: (err) => this.error = err?.error?.message || 'Chargement impossible'
    });
  }

  startCreate() {
    this.form.reset({ id: undefined, nom: '', prenom: '', mail: '', numTel: '', adresse1: '', adresse2: '', ville: '', codePostale: '', pays: '' });
    this.clientPhotoFile = null;
    this.editing = true;
  }

  startEdit(c: ClientDto) {
    this.form.patchValue({
      id: c.id,
      nom: c.nom || '',
      prenom: c.prenom || '',
      mail: c.mail || '',
      numTel: c.numTel || '',
      adresse1: c.adresse?.adresse1 || '',
      adresse2: c.adresse?.adresse2 || '',
      ville: c.adresse?.ville || '',
      codePostale: c.adresse?.codePostale || '',
      pays: c.adresse?.pays || ''
    });
    this.editing = true;
  }

  cancel() { this.editing = false; this.error = null; }

  save() {
    if (this.form.invalid) return;
    this.saving = true; this.error = null;
    const v = this.form.value;
    const dto: ClientDto = {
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
        const finalize = () => { this.saving = false; this.editing = false; this.load(); this.clientPhotoFile = null; };
        if (this.clientPhotoFile && saved?.id) {
          const title = `${dto.nom || ''} ${dto.prenom || ''}`.trim() || 'client';
          this.photoApi.upload('client', saved.id!, this.clientPhotoFile, title).subscribe({ next: finalize, error: finalize });
        } else {
          finalize();
        }
      },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Erreur enregistrement'; }
    });
  }

  remove(c: ClientDto) {
    if (!c.id) return;
    if (!confirm('Supprimer ce client ?')) return;
    this.api.delete(c.id).subscribe({
      next: () => this.load(),
      error: (err) => this.error = err?.error?.message || 'Suppression impossible'
    });
  }

  onClientFormPhotoChange(e: Event) {
    const input = e.target as HTMLInputElement;
    this.clientPhotoFile = input.files && input.files.length ? input.files[0] : null;
  }
}
