import { Routes } from '@angular/router';
import { EmployeeListComponent } from './pages/employee-list/employee-list.component';
import { EmployeePageLayoutComponent } from './layouts';

export const routes: Routes = [
  {
    path: '',
    component: EmployeePageLayoutComponent,
    children: [
      {
        path: '',
        component: EmployeeListComponent
      },
      {
        path: 'employees',
        component: EmployeeListComponent
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
