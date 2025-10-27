import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../reusable/button/button.component';

@Component({
  selector: 'app-import-employee-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent],
  templateUrl: './import-employee-modal.component.html',
  styleUrl: './import-employee-modal.component.scss'
})
export class ImportEmployeeModalComponent {
  @Input() isOpen = false;
  @Output() closeModal = new EventEmitter<void>();
  @Output() importCompleted = new EventEmitter<void>();

  // Form data
  formData = {
    employeesFor: 'HMCL-EMP',
    file: null as File | null,
    noOfEmployees: 150
  };

  maxEmployees = 150;

  onBackdropClick(event: MouseEvent) {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.onClose();
    }
  }

  onClose() {
    this.closeModal.emit();
    this.resetForm();
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.formData.file = input.files[0];
    }
  }

  onDownloadSamplesheet() {
    // Create a temporary anchor element to trigger download
    const link = document.createElement('a');
    link.href = '/assets/sample/employees.samplesheet.xlsx';
    link.download = 'employees.samplesheet.xlsx';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  onSave() {
    if (!this.formData.file) {
      alert('Please select a file to upload');
      return;
    }

    if (this.formData.noOfEmployees > this.maxEmployees) {
      alert(`Maximum ${this.maxEmployees} employees allowed`);
      return;
    }

    // TODO: Implement file upload and processing
    console.log('Importing employees:', this.formData);
    
    this.importCompleted.emit();
    this.onClose();
  }

  private resetForm() {
    this.formData = {
      employeesFor: 'HMCL-EMP',
      file: null,
      noOfEmployees: 150
    };
  }
}
