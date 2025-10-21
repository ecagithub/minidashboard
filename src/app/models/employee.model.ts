export interface Employee {
id: string; 
name: string;
email: string;
department: 'HR' | 'Engineering' | 'Sales' | 'Marketing' | string;
dateOfJoining: string; 
}