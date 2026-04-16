import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [

  // Default redirect
  { path: '', redirectTo: '/products', pathMatch: 'full' },

  // Module 1 — Auth
  {
    path: 'auth',
    loadChildren: () =>
      import('./modules/auth/auth.module').then(m => m.AuthModule)
  },

  // Module 2 — Products
  {
    path: 'products',
    loadChildren: () =>
      import('./modules/products/products.module').then(m => m.ProductsModule)
  },

  // Module 3 — Orders & Cart (protected)
  {
    path: 'orders',
    canActivate: [AuthGuard],
    loadChildren: () =>
      import('./modules/orders/orders.module').then(m => m.OrdersModule)
  },

  // Module 4 — Admin (protected + role check)
  {
    path: 'admin',
    canActivate: [AuthGuard],
    data: { role: 'Admin' },
    loadChildren: () =>
      import('./modules/admin/admin.module').then(m => m.AdminModule)
  },

  // Wildcard
  { path: '**', redirectTo: '/products' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}