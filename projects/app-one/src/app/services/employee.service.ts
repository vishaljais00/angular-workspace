import { Injectable, signal } from '@angular/core';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private employees = signal<Employee[]>([
    {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@company.com',
      phone: '555-0101',
      department: 'Engineering',
      position: 'Senior Developer',
      salary: 95000,
      hireDate: new Date('2020-03-15')
    },
    {
      id: 2,
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@company.com',
      phone: '555-0102',
      department: 'Marketing',
      position: 'Marketing Manager',
      salary: 85000,
      hireDate: new Date('2019-07-22')
    },
    {
      id: 3,
      firstName: 'Bob',
      lastName: 'Johnson',
      email: 'bob.johnson@company.com',
      phone: '555-0103',
      department: 'Sales',
      position: 'Sales Representative',
      salary: 70000,
      hireDate: new Date('2021-01-10')
    }
  ]);

  private nextId = 4;

  // Get all employees
  getEmployees() {
    return this.employees.asReadonly();
  }

  // Get employee by ID
  getEmployeeById(id: number): Employee | undefined {
    return this.employees().find(emp => emp.id === id);
  }

  // Add new employee
  addEmployee(employee: Omit<Employee, 'id'>): void {
    const newEmployee: Employee = {
      ...employee,
      id: this.nextId++
    };
    this.employees.update(emps => [...emps, newEmployee]);
  }

  // Update existing employee
  updateEmployee(id: number, updatedEmployee: Omit<Employee, 'id'>): void {
    this.employees.update(emps =>
      emps.map(emp => emp.id === id ? { ...updatedEmployee, id } : emp)
    );
  }

  // Delete employee
  deleteEmployee(id: number): void {
    this.employees.update(emps => emps.filter(emp => emp.id !== id));
  }
}
