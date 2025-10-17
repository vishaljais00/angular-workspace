import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './employee-edit.component.html',
  styleUrl: './employee-edit.component.css'
})
export class EmployeeEditComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private employeeService = inject(EmployeeService);
  
  employeeId = signal<number>(0);
  employee = signal<Partial<Employee>>({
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

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.employeeId.set(id);
    
    const emp = this.employeeService.getEmployeeById(id);
    if (emp) {
      this.employee.set({ ...emp });
    } else {
      this.router.navigate(['/employees']);
    }
  }

  onSubmit(): void {
    const emp = this.employee();
    if (this.isValidEmployee(emp)) {
      this.employeeService.updateEmployee(this.employeeId(), emp as Omit<Employee, 'id'>);
      this.router.navigate(['/employees/view', this.employeeId()]);
    }
  }

  private isValidEmployee(emp: Partial<Employee>): emp is Omit<Employee, 'id'> {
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
    this.router.navigate(['/employees/view', this.employeeId()]);
  }
}
