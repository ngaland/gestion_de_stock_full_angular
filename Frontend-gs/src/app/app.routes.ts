import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { LandingPageComponent } from './features/landing/landing-page.component';
import { LoginComponent } from './features/auth/login.component';
import { RegisterComponent } from './features/auth/register.component';
import { DashboardLayoutComponent } from './features/dashboard/dashboard-layout.component';
import { ArticlesListComponent } from './features/articles/articles-list.component';
import { CategoriesListComponent } from './features/categories/categories-list.component';
import { ClientsListComponent } from './features/clients/clients-list.component';
import { FournisseursListComponent } from './features/fournisseurs/fournisseurs-list.component';
import { VentesListComponent } from './features/ventes/ventes-list.component';
import { MvtStockComponent } from './features/mvt/mvt-stock.component';
import { ChangePasswordComponent } from './features/users/change-password.component';

export const routes: Routes = [
  { path: '', component: LandingPageComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: 'dashboard',
    component: DashboardLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'articles', pathMatch: 'full' },
      { path: 'articles', component: ArticlesListComponent },
      { path: 'categories', component: CategoriesListComponent },
      { path: 'clients', component: ClientsListComponent },
      { path: 'fournisseurs', component: FournisseursListComponent },
      { path: 'ventes', component: VentesListComponent },
      { path: 'mvt-stock', component: MvtStockComponent },
      { path: 'change-password', component: ChangePasswordComponent },
      // Placeholders for upcoming features
      { path: 'commandes-clients', loadComponent: () => import('./features/orders/clients/commandes-clients-list.component').then(m => m.CommandesClientsListComponent) },
      { path: 'commandes-fournisseurs', loadComponent: () => import('./features/orders/fournisseurs/commandes-fournisseurs-list.component').then(m => m.CommandesFournisseursListComponent) },
      { path: 'commandes-clients/:id', loadComponent: () => import('./features/orders/clients/commande-client-detail.component').then(m => m.CommandeClientDetailComponent) },
      { path: 'commandes-fournisseurs/:id', loadComponent: () => import('./features/orders/fournisseurs/commande-fournisseur-detail.component').then(m => m.CommandeFournisseurDetailComponent) },
    ]
  },
  { path: '**', redirectTo: '' }
];
