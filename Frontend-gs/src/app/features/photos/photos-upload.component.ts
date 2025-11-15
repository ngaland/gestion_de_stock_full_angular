import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { PhotoService } from '../../core/services/photo.service';

@Component({
  selector: 'app-photos-upload',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section class="max-w-xl">
      <h2 class="text-xl font-semibold mb-4">Téléverser une photo</h2>
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 select-none">Contexte <span class="text-red-600">*</span></label>
          <select formControlName="context" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-900 focus:ring-gray-900">
            <option value="article">Article</option>
            <option value="client">Client</option>
            <option value="fournisseur">Fournisseur</option>
            <option value="utilisateur">Utilisateur</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 select-none">ID <span class="text-red-600">*</span></label>
          <input type="number" formControlName="id" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-900 focus:ring-gray-900" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 select-none">Titre <span class="text-red-600">*</span></label>
          <input type="text" formControlName="title" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-900 focus:ring-gray-900" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 select-none">Fichier <span class="text-red-600">*</span></label>
          <input type="file" (change)="onFile($event)" accept="image/*" class="mt-1 block w-full text-sm" />
        </div>
        <button [disabled]="form.invalid || !file || loading" class="px-4 py-2 rounded-md bg-gray-900 text-white hover:bg-gray-800 disabled:opacity-50">{{ loading ? 'Envoi...' : 'Envoyer' }}</button>
        <div *ngIf="message" class="mt-3 text-sm text-emerald-700">{{ message }}</div>
        <div *ngIf="error" class="mt-3 text-sm text-red-600">{{ error }}</div>
      </form>
    </section>
  `
})
export class PhotosUploadComponent {
  private fb = inject(FormBuilder);
  private api = inject(PhotoService);

  file: File | null = null;
  loading = false;
  message: string | null = null;
  error: string | null = null;

  form = this.fb.group({
    context: ['article', [Validators.required]],
    id: [0, [Validators.required]],
    title: ['', [Validators.required]]
  });

  onFile(e: Event) {
    const input = e.target as HTMLInputElement;
    this.file = input.files && input.files.length ? input.files[0] : null;
  }

  onSubmit() {
    if (this.form.invalid || !this.file) return;
    this.loading = true; this.error = null; this.message = null;
    const v = this.form.value;
    this.api.upload(v.context!, Number(v.id!), this.file!, v.title!).subscribe({
      next: () => { this.loading = false; this.message = 'Photo téléversée'; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Échec du téléversement'; }
    });
  }
}
