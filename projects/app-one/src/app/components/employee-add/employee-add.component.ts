import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-add',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './employee-add.component.html',
  styleUrl: './employee-add.component.css'
})
export class EmployeeAddComponent {
  private router = inject(Router);
  private employeeService = inject(EmployeeService);
  
  employee = signal<Omit<Employee, 'id'>>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: '',
    position: '',
    salary: 0,
    hireDate: new Date()
  });

  departments = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations'];

  onSubmit(): void {
    const emp = this.employee();
    if (this.isValidEmployee(emp)) {
      this.employeeService.addEmployee(emp);
      this.router.navigate(['/employees']);
    }
  }

  private isValidEmployee(emp: Omit<Employee, 'id'>): boolean {
    return !!(
      emp.firstName &&
      emp.lastName &&
      emp.email &&
      emp.phone &&
      emp.department &&
      emp.position &&
      emp.salary &&
      emp.hireDate
    );
  }

  cancel(): void {
    this.router.navigate(['/employees']);
  }
}
