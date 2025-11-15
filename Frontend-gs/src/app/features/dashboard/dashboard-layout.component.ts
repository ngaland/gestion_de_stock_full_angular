import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-[80vh] grid grid-cols-1 md:grid-cols-[240px_1fr] bg-white">
  <aside class="border-r border-gray-300 bg-white shadow-md">
    <div class="p-5 font-bold text-lg text-orange-700 border-b border-gray-200">Backoffice</div>
    <nav class="px-3 py-4 text-sm space-y-2">
      <a routerLink="articles" routerLinkActive="bg-orange-700 text-white font-bold" 
         class="block px-4 py-2 rounded transition-colors duration-300 hover:bg-orange-600 hover:text-white font-semibold">
        Articles
      </a>
      <a routerLink="categories" routerLinkActive="bg-orange-700 text-white font-bold" 
         class="block px-4 py-2 rounded transition-colors duration-300 hover:bg-orange-600 hover:text-white font-semibold">
        Catégories
      </a>
      <a routerLink="clients" routerLinkActive="bg-orange-700 text-white font-bold" 
         class="block px-4 py-2 rounded transition-colors duration-300 hover:bg-orange-600 hover:text-white font-semibold">
        Clients
      </a>
      <a routerLink="fournisseurs" routerLinkActive="bg-orange-700 text-white font-bold" 
         class="block px-4 py-2 rounded transition-colors duration-300 hover:bg-orange-600 hover:text-white font-semibold">
        Fournisseurs
      </a>
      <a routerLink="commandes-clients" routerLinkActive="bg-orange-700 text-white font-bold" 
         class="block px-4 py-2 rounded transition-colors duration-300 hover:bg-orange-600 hover:text-white font-semibold">
        Cmd. Clients
      </a>
      <a routerLink="commandes-fournisseurs" routerLinkActive="bg-orange-700 text-white font-bold" 
         class="block px-4 py-2 rounded transition-colors duration-300 hover:bg-orange-600 hover:text-white font-semibold">
        Cmd. Fournisseurs
      </a>
      <a routerLink="mvt-stock" routerLinkActive="bg-orange-700 text-white font-bold" 
         class="block px-4 py-2 rounded transition-colors duration-300 hover:bg-orange-600 hover:text-white font-semibold">
        Mouvements Stock
      </a>
      <a routerLink="ventes" routerLinkActive="bg-orange-700 text-white font-bold" 
         class="block px-4 py-2 rounded transition-colors duration-300 hover:bg-orange-600 hover:text-white font-semibold">
        Ventes
      </a>
      <a routerLink="change-password" routerLinkActive="bg-orange-700 text-white font-bold" 
         class="block px-4 py-2 rounded transition-colors duration-300 hover:bg-orange-600 hover:text-white font-semibold">
        Mot de passe
      </a>
    </nav>
  </aside>
  <section class="p-6 bg-gray-50 min-h-[80vh]">
    <router-outlet></router-outlet>
  </section>
</div>

  `
})
export class DashboardLayoutComponent {}
