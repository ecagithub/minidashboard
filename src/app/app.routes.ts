import { Routes } from '@angular/router';
import { NotFoundComponent } from './modules/admin/pages/not-found/not-found.component';
export const routes: Routes = [

      {
    path: '',

    children: [
      {
        path: '',
        loadChildren: () => import('./modules/admin/admin.module').then(m => m.AdminModule)
      },
        { path: '**', component: NotFoundComponent }
    ]
  },
];
