import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reset-credentials-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reset-credentials-modal.component.html',
  styleUrl: './reset-credentials-modal.component.scss'
})
export class ResetCredentialsModalComponent implements OnInit {
  @Input() employeeId: string | null = null;
  @Input() isOpen = false;
  @Output() closeModal = new EventEmitter<void>();
  @Output() credentialsUpdated = new EventEmitter<any>();

  // Form data
  formData = {
    employeeType: '',
    employeeName: '',
    emailAddress: '',
    username: '',
    password: ''
  };

  ngOnInit(): void {
    if (this.employeeId) {
      this.loadEmployeeData();
    }
  }

  loadEmployeeData(): void {
    // Load employee data based on employeeId
    // For now, using mock data
    this.formData = {
      employeeType: 'Administrator',
      employeeName: 'Manish Sarna',
      emailAddress: 'manish.sarna@heromotocorp.com',
      username: 'manish',
      password: ''
    };
  }

  onUpdate(field: string): void {
    console.log(`Update ${field}:`, this.formData[field as keyof typeof this.formData]);
    // Implement update logic for specific field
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
}
