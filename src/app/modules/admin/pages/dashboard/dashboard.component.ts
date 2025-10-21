import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { EmployeeService } from '../../../../services/employee.service';
import { Employee } from '../../../../models/employee.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  imports: [CommonModule]
})
export class DashboardComponent implements OnInit, OnDestroy {
  employees: Employee[] = [];
  subscription!: Subscription;

  departments = ['HR', 'Engineering', 'Sales', 'Marketing'];

  // Computed stats
  totalEmployees = 0;
  recentJoinees: Employee[] = [];
  activeEmployees: Employee[] = []; // if you have active/inactive flag
  departmentCounts: Record<string, number> = {};

  constructor(private svc: EmployeeService) {}

  ngOnInit() {
    this.subscription = this.svc.getAll().subscribe((list) => {
      this.employees = list;
      this.computeStats();
    });
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }

  computeStats() {
    const today = new Date();
    this.totalEmployees = this.employees.length;

    this.recentJoinees = this.employees.filter((e) => {
      const doj = new Date(e.dateOfJoining);
      const thirtyDaysAgo = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 30);
      return doj >= thirtyDaysAgo;
    });

    this.activeEmployees = [...this.employees]; // Modify if you track active status

    this.departmentCounts = this.departments.reduce((acc, dept) => {
      acc[dept] = this.employees.filter((e) => e.department === dept).length;
      return acc;
    }, {} as Record<string, number>);
  }
}
