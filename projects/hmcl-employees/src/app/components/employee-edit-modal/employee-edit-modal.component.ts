import { Component, inject, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';
import { ButtonComponent } from '../reusable/button/button.component';

@Component({
  selector: 'app-employee-edit-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent],
  templateUrl: './employee-edit-modal.component.html',
  styleUrl: './employee-edit-modal.component.scss'
})
export class EmployeeEditModalComponent implements OnInit {
  @Input() employeeId: string | null = null;
  @Input() isOpen = false;
  @Input() mode: 'add' | 'edit' = 'edit'; // Add mode input
  @Output() closeModal = new EventEmitter<void>();
  @Output() employeeSaved = new EventEmitter<Employee>();

  private employeeService = inject(EmployeeService);

  // Form data
  formData: Partial<Employee> & { 
    emailAddress?: string;
    username?: string;
    password?: string;
  } = {
    id: '',
    name: '',
    role: '',
    code: '',
    phone: '',
    email: '',
    status: 'Active',
    emailAddress: '',
    username: '',
    password: ''
  };

  employeeTypes = [
    'Administrator',
    'Admin Employee',
    'Regional Head After Sales',
    'Super Admin',
    'Country Manager',
    'Learning Management',
    'Country Manager - Sales',
    'Business Head',
    'Manager'
  ];

  ngOnInit(): void {
    if (this.mode === 'edit' && this.employeeId) {
      this.loadEmployee();
    } else if (this.mode === 'add') {
      // Generate new employee ID
      this.formData.id = this.generateEmployeeId();
    }
  }

  loadEmployee(): void {
    if (!this.employeeId) return;
    
    const employee = this.employeeService.getEmployeeById(this.employeeId);
    if (employee) {
      this.formData = { ...employee };
    }
  }

  generateEmployeeId(): string {
    const timestamp = Date.now().toString().slice(-5);
    return `HMCL-EMP-${timestamp}`;
  }

  onSave(): void {
    if (!this.isFormValid()) {
      return;
    }

    if (this.mode === 'edit' && this.employeeId) {
      // Update existing employee
      this.employeeService.updateEmployee(this.employeeId, this.formData);
    } else if (this.mode === 'add') {
      // Add new employee
      const newEmployee: Employee = {
        id: this.formData.id!,
        name: this.formData.name!,
        role: this.formData.role!,
        code: this.formData.code!,
        phone: this.formData.phone!,
        email: this.formData.email!,
        status: this.formData.status!
      };
      this.employeeService.addEmployee(newEmployee);
    }

    this.employeeSaved.emit(this.formData as Employee);
    this.close();
  }

  onCancel(): void {
    this.close();
  }

  close(): void {
    this.closeModal.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  isFormValid(): boolean {
    const baseValid = !!(this.formData.name && this.formData.role);
    
    if (this.mode === 'add') {
      return baseValid && !!(this.formData.username && this.formData.password && this.formData.emailAddress);
    }
    
    return baseValid;
  }

  generatePassword(): void {
    // Generate a random password
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%';
    let password = '';
    password += chars.charAt(Math.floor(Math.random() * 26)); // Uppercase
    password += chars.charAt(26 + Math.floor(Math.random() * 26)); // Lowercase
    password += chars.charAt(52 + Math.floor(Math.random() * 10)); // Number
    password += chars.charAt(62 + Math.floor(Math.random() * 5)); // Special
    
    for (let i = 4; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    this.formData.password = password;
  }
}
