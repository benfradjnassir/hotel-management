import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login.component').then(m => m.LoginComponent)
  },
  { path: '', redirectTo: 'hotels', pathMatch: 'full' },
  {
    path: 'hotels',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./hotels/hotel-list.component').then(m => m.HotelListComponent)
      },
      {
        path: 'add',
        loadComponent: () =>
          import('./hotels/hotel-form.component').then(m => m.HotelFormComponent)
      },
      {
        path: 'edit/:id',
        loadComponent: () =>
          import('./hotels/hotel-form.component').then(m => m.HotelFormComponent)
      },
      {
        path: ':id',
        loadComponent: () =>
          import('./hotels/hotel-details.component').then(m => m.HotelDetailsComponent)
      }
    ]
  },
  {
    path: 'rooms',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./rooms/room-list.component').then(m => m.RoomListComponent)
      },
      {
        path: 'add',
        loadComponent: () =>
          import('./rooms/room-form.component').then(m => m.RoomFormComponent)
      },
      {
        path: 'edit/:id',
        loadComponent: () =>
          import('./rooms/room-form.component').then(m => m.RoomFormComponent)
      },
      {
        path: ':id',
        loadComponent: () =>
          import('./rooms/room-details.component').then(m => m.RoomDetailsComponent)
      }
    ]
  },
  { path: '**', redirectTo: 'hotels' }
];
