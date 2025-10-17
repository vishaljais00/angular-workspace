import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-view',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employee-view.component.html',
  styleUrl: './employee-view.component.css'
})
export class EmployeeViewComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private employeeService = inject(EmployeeService);
  
  employee = signal<Employee | undefined>(undefined);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const emp = this.employeeService.getEmployeeById(id);
    
    if (emp) {
      this.employee.set(emp);
    } else {
      this.router.navigate(['/employees']);
    }
  }

  deleteEmployee(): void {
    const emp = this.employee();
    if (emp && confirm(`Are you sure you want to delete ${emp.firstName} ${emp.lastName}?`)) {
      this.employeeService.deleteEmployee(emp.id);
      this.router.navigate(['/employees']);
    }
  }
}
