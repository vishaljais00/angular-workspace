import { Injectable, signal, computed } from '@angular/core';
import { Employee, ROLES } from '../models/employee.model';

// Mock employee data
const MOCK_EMPLOYEES: Employee[] = [
  {
    id: 'HMCL-EMP-10002',
    name: 'Manish Sarna',
    role: 'Administrator',
    code: '3813',
    phone: '+919999175710',
    email: 'manish.sarna@heromotocorp.com',
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10003',
    name: 'Nimish Choudhary',
    role: 'Admin Employee',
    code: '11008',
    phone: '+917738743880',
    email: null,
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10004',
    name: 'lion',
    role: 'Regional Head After Sales',
    code: 'lion',
    phone: null,
    email: null,
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10005',
    name: 'Chandan Mishra',
    role: 'Administrator',
    code: 'N/A',
    phone: null,
    email: null,
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10006',
    name: 'Ovisiddharthan Kothandaraman',
    role: 'Admin Employee',
    code: 'N/A',
    phone: null,
    email: null,
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10007',
    name: 'Ranjit Prasad Kakoti',
    role: 'Regional Head After Sales',
    code: '5678',
    phone: '+919766600402',
    email: 'ranjit.kakoti@heromotocorp.com',
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10008',
    name: 'Priya Sharma',
    role: 'Marketing Manager',
    code: '7890',
    phone: '+919876543210',
    email: 'priya.sharma@heromotocorp.com',
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10009',
    name: 'Rajesh Kumar',
    role: 'Sales Executive',
    code: '4567',
    phone: '+918765432109',
    email: 'rajesh.kumar@heromotocorp.com',
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10010',
    name: 'Anita Desai',
    role: 'HR Manager',
    code: '2345',
    phone: '+917654321098',
    email: 'anita.desai@heromotocorp.com',
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10011',
    name: 'Vikram Singh',
    role: 'Technical Lead',
    code: '6789',
    phone: '+916543210987',
    email: 'vikram.singh@heromotocorp.com',
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10012',
    name: 'Kavya Reddy',
    role: 'Finance Executive',
    code: '9012',
    phone: '+915432109876',
    email: 'kavya.reddy@heromotocorp.com',
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10013',
    name: 'Amit Patel',
    role: 'Administrator',
    code: '1357',
    phone: '+914321098765',
    email: 'amit.patel@heromotocorp.com',
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10014',
    name: 'Sunita Jain',
    role: 'Regional Head After Sales',
    code: '2468',
    phone: '+913210987654',
    email: 'sunita.jain@heromotocorp.com',
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10015',
    name: 'Manoj Gupta',
    role: 'Sales Executive',
    code: '1122',
    phone: '+912109876543',
    email: 'manoj.gupta@heromotocorp.com',
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10016',
    name: 'Deepika Singh',
    role: 'Marketing Manager',
    code: '3344',
    phone: '+911098765432',
    email: 'deepika.singh@heromotocorp.com',
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10017',
    name: 'Arjun Sharma',
    role: 'Technical Lead',
    code: '5566',
    phone: '+910987654321',
    email: 'arjun.sharma@heromotocorp.com',
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10018',
    name: 'Neha Agarwal',
    role: 'HR Manager',
    code: '7788',
    phone: '+919876543210',
    email: 'neha.agarwal@heromotocorp.com',
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10019',
    name: 'Rohit Verma',
    role: 'Admin Employee',
    code: '9900',
    phone: '+918765432109',
    email: 'rohit.verma@heromotocorp.com',
    status: 'Active'
  },
  {
    id: 'HMCL-EMP-10020',
    name: 'Sonia Khan',
    role: 'Finance Executive',
    code: '1011',
    phone: '+917654321098',
    email: 'sonia.khan@heromotocorp.com',
    status: 'Active'
  }
];

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  // Private signals
  private employeesSignal = signal<Employee[]>(MOCK_EMPLOYEES);
  private searchQuerySignal = signal<string>('');
  private selectedRoleSignal = signal<string>('All');

  // Public readonly signals
  readonly allEmployees = this.employeesSignal.asReadonly();
  readonly searchQuery = this.searchQuerySignal.asReadonly();
  readonly selectedRole = this.selectedRoleSignal.asReadonly();
  readonly roles = signal(ROLES);

  // Computed filtered employees
  readonly filteredEmployees = computed(() => {
    let employees = this.employeesSignal();
    const query = this.searchQuerySignal().toLowerCase();
    const role = this.selectedRoleSignal();

    // Filter by role
    if (role !== 'All') {
      employees = employees.filter(emp => emp.role === role);
    }

    // Filter by search query
    if (query) {
      employees = employees.filter(emp =>
        emp.name.toLowerCase().includes(query) ||
        emp.role.toLowerCase().includes(query) ||
        emp.code.toLowerCase().includes(query) ||
        emp.phone?.includes(query) ||
        emp.email?.toLowerCase().includes(query)
      );
    }

    return employees;
  });

  // Methods
  setSearchQuery(query: string): void {
    this.searchQuerySignal.set(query);
  }

  setSelectedRole(role: string): void {
    this.selectedRoleSignal.set(role);
  }

  getEmployeeById(id: string): Employee | undefined {
    return this.employeesSignal().find(emp => emp.id === id);
  }

  addEmployee(employee: Employee): void {
    this.employeesSignal.update(employees => [...employees, employee]);
  }

  updateEmployee(id: string, updatedEmployee: Partial<Employee>): void {
    this.employeesSignal.update(employees =>
      employees.map(emp => emp.id === id ? { ...emp, ...updatedEmployee } : emp)
    );
  }

  deleteEmployee(id: string): void {
    this.employeesSignal.update(employees =>
      employees.filter(emp => emp.id !== id)
    );
  }

  resetCredentials(id: string): void {
    console.log(`Reset credentials for employee: ${id}`);
    // Implement password reset logic here
  }

  exportToExcel(): void {
    console.log('Exporting employees to Excel...');
    // Implement Excel export logic here
  }

  importFromExcel(file: File): void {
    console.log('Importing employees from Excel:', file.name);
    // Implement Excel import logic here
  }
}
