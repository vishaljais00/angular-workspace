import { Routes } from '@angular/router';
import { EmployeeListComponent } from './components/employee-list/employee-list.component';
import { EmployeeViewComponent } from './components/employee-view/employee-view.component';
import { EmployeeEditComponent } from './components/employee-edit/employee-edit.component';
import { EmployeeAddComponent } from './components/employee-add/employee-add.component';
import { WidgetInfoComponent } from './components/widget-info/widget-info.component';

export const routes: Routes = [
  { path: '', redirectTo: '/employees', pathMatch: 'full' },
  { path: 'employees', component: EmployeeListComponent },
  { path: 'employees/add', component: EmployeeAddComponent },
  { path: 'employees/view/:id', component: EmployeeViewComponent },
  { path: 'employees/edit/:id', component: EmployeeEditComponent },
  { path: 'widget-info', component: WidgetInfoComponent },
  { path: '**', redirectTo: '/employees' }
];
