import { RouterModule, Routes } from '@angular/router';
import { AdminLayoutComponent } from '../../layouts/admin-layout/admin-layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { NgModule } from '@angular/core';
import { EmployeeListComponent } from './pages/employee-list/employee-list.component';
import { EmployeeFormComponent } from './pages/employee-form/employee-form.component';

const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      { path: '', component: DashboardComponent, data: { title: 'Mini Dashboard - Dashboard' } },
      { path: 'employees/add', component: EmployeeFormComponent, data: { title: 'Mini Dashboard - Employee Add' } },
      { path: 'employees/list', component: EmployeeListComponent, data: { title: 'Mini Dashboard - Employee List' } },
      { path: 'edit/:id', component: EmployeeFormComponent },

        
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  
})
export class AdminRoutingModule { }