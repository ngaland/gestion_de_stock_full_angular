import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="min-h-screen flex flex-col bg-cover bg-center bg-no-repeat" [style.background-image]="'url(assets/images/img1.jpg)'">


      <main class="flex-1">
        <div class="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
          <h1 class="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-[rgb(235,124,21)]">
          Modern stock and sales management</h1>
          <p class="text-lg mb-8 text-[beige]">Manage articles, categories, clients, suppliers, orders, stock movements and sales. Secure access with JWT authentication.</p>
            <div class="flex gap-4">
              <a routerLink="/register" class="inline-flex items-center px-6 py-3 rounded-lg bg-gray-900 text-white hover:bg-gray-800">Get started</a>
              <a routerLink="/login" class="inline-flex items-center px-6 py-3 rounded-lg border border-gray-300 text-[beige] hover:text-black hover:bg-gray-50">I already have an account</a>
            </div>
          </div>
          <div class="bg-transparent backdrop-blur-lg rounded-xl shadow-sm border p-6 text-[rgb(221, 141, 20)]">
          <ul class="space-y-3 ">
              <li class="flex items-start gap-3"><span class="size-2 mt-2 rounded-full bg-emerald-500"></span><span>CRUD Articles, Categories</span></li>
              <li class="flex items-start gap-3"><span class="size-2 mt-2 rounded-full bg-emerald-500"></span><span>Clients, Suppliers, Orders</span></li>
              <li class="flex items-start gap-3"><span class="size-2 mt-2 rounded-full bg-emerald-500"></span><span>Stock movements and Sales</span></li>
              <li class="flex items-start gap-3"><span class="size-2 mt-2 rounded-full bg-emerald-500"></span><span>JWT-secured API</span></li>
              <li class="flex items-start gap-3"><span class="size-2 mt-2 rounded-full bg-emerald-500"></span><span>OpenAPI-generated services</span></li>
            </ul>
          </div>
        </div>
      </main>

     
    </section>
  `
})
export class LandingPageComponent { year = new Date().getFullYear(); }
