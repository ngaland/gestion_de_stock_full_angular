import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArticleService } from '../../core/services/article.service';
import { ArticleDto } from '../../models/article.models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="max-w-7xl mx-auto px-4 py-8 ">
      <h1 class="text-2xl font-semibold mb-6">Articles</h1>

      <div *ngIf="loading" class="text-gray-600">Loading articles...</div>
      <div *ngIf="error" class="text-red-600">{{ error }}</div>

      <div class="overflow-x-auto bg-white border rounded-xl shadow-sm" *ngIf="!loading && !error">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-4 py-3 font-medium text-gray-700">Code</th>
              <th class="px-4 py-3 font-medium text-gray-700">Designation</th>
              <th class="px-4 py-3 font-medium text-gray-700">Price (TTC)</th>
              <th class="px-4 py-3 font-medium text-gray-700">Category</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let a of articles" class="border-t">
              <td class="px-4 py-3">{{ a.codeArticle }}</td>
              <td class="px-4 py-3">{{ a.designation }}</td>
              <td class="px-4 py-3">{{ a.prixUnitaireTtc || a.prixUnitaireHt }}</td>
              <td class="px-4 py-3">{{ a.category?.designation }}</td>
            </tr>
            <tr *ngIf="articles.length === 0" class="border-t">
              <td colspan="4" class="px-4 py-6 text-center text-gray-500">No articles found.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `
})
export class DashboardComponent {
  private articleService = inject(ArticleService);
  loading = true;
  error: string | null = null;
  articles: ArticleDto[] = [];

  constructor() {
    this.articleService.findAll().subscribe({
      next: (data) => { this.articles = data || []; this.loading = false; },
      error: (err) => { this.error = err?.error?.message || 'Failed to load articles'; this.loading = false; }
    });
  }
}
