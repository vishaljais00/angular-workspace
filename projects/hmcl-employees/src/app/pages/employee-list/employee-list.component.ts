import { Component, inject, ViewChild, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { EmployeeEditModalComponent } from '../../components/employee-edit-modal/employee-edit-modal.component';
import { ResetCredentialsModalComponent } from '../../components/reset-credentials-modal/reset-credentials-modal.component';
import { ImportEmployeeModalComponent } from '../../components/import-employee-modal/import-employee-modal.component';
import { ReusablePaginationComponent } from '../../components/reusable/pagination';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule, EmployeeEditModalComponent, ResetCredentialsModalComponent, ImportEmployeeModalComponent, ReusablePaginationComponent],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.scss'
})
export class EmployeeListComponent {
  private employeeService = inject(EmployeeService);

  @ViewChild(ReusablePaginationComponent) paginationComponent!: ReusablePaginationComponent;

  // Expose service data to template
  readonly filteredEmployees = this.employeeService.filteredEmployees;
  readonly roles = this.employeeService.roles;
  readonly searchQuery = this.employeeService.searchQuery;
  readonly selectedRole = this.employeeService.selectedRole;

  // Pagination data
  paginatedEmployees: any[] = [];
  totalItems = 0;
  pageSize = 6;

  // Modal state
  isEditModalOpen = false;
  isResetModalOpen = false;
  isImportModalOpen = false;
  selectedEmployeeId: string | null = null;
  modalMode: 'add' | 'edit' = 'edit';

  constructor() {
    // Effect to update pagination when filtered employees change
    effect(() => {
      const filtered = this.filteredEmployees();
      this.totalItems = filtered.length;
      
      // Initialize paginated employees with first page
      if (filtered.length > 0) {
        this.paginatedEmployees = filtered.slice(0, this.pageSize);
      } else {
        this.paginatedEmployees = [];
      }
      
      // Reset pagination when filters change
      if (this.paginationComponent) {
        this.paginationComponent.reset();
      }
    });
  }

  onSearchChange(event: Event): void {
    const query = (event.target as HTMLInputElement).value;
    this.employeeService.setSearchQuery(query);
  }

  onRoleFilter(role: string): void {
    this.employeeService.setSelectedRole(role);
  }

  // Pagination event handlers
  onPaginationStateChange(state: any): void {
    // Get the current page of employees
    this.paginatedEmployees = this.paginationComponent.getPagedData(this.filteredEmployees());
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }

  onAddEmployee(): void {
    this.modalMode = 'add';
    this.selectedEmployeeId = null;
    this.isEditModalOpen = true;
  }

  onEdit(employeeId: string): void {
    this.modalMode = 'edit';
    this.selectedEmployeeId = employeeId;
    this.isEditModalOpen = true;
  }

  onCloseEditModal(): void {
    this.isEditModalOpen = false;
    this.selectedEmployeeId = null;
  }

  onEmployeeSaved(): void {
    console.log('Employee saved successfully');
    // Modal will close automatically
  }

  onResetCredentials(employeeId: string): void {
    this.selectedEmployeeId = employeeId;
    this.isResetModalOpen = true;
  }

  onCloseResetModal(): void {
    this.isResetModalOpen = false;
    this.selectedEmployeeId = null;
  }

  onCredentialsUpdated(): void {
    console.log('Credentials updated successfully');
    // Modal will close automatically
  }

  onExportExcel(): void {
    this.employeeService.exportToExcel();
  }

  onImportExcel(event: Event): void {
    // Open the import modal instead of direct file handling
    this.isImportModalOpen = true;
  }

  onCloseImportModal(): void {
    this.isImportModalOpen = false;
  }

  onImportCompleted(): void {
    console.log('Import completed successfully');
    // Modal will close automatically
  }

  onNewEmployee(): void {
    console.log('Create new employee');
    // Navigate to create page or open modal
  }
}
