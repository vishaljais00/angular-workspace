export interface Employee {
  id: string;
  name: string;
  role: string;
  code: string;
  phone: string | null;
  email: string | null;
  status: 'Active' | 'Inactive';
  avatar?: string;
}

export const ROLES = [
  'All',
  'Administrator',
  'Admin Employee',
  'Regional Head After Sales',
  'Super Admin',
  'Country Manager',
  'Learning Management',
  'Country Manager - Sales',
  'Business Head',
  'Manager',
  'Marketing Manager',
  'Sales Executive',
  'HR Manager',
  'Technical Lead',
  'Finance Executive'
] as const;

export type EmployeeRole = typeof ROLES[number];
