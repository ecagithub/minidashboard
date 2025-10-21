import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Employee } from '../../../../models/employee.model';
import { EmployeeService } from '../../../../services/employee.service';
import { exportToCsv } from '../../../../utils/csv-export';
import { DatePipe } from '@angular/common';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ConfirmDialogComponent } from '../../../../components/confirm-dialog/confirm-dialog.component';
@Component({
  selector: 'app-employee-list',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterModule, ConfirmDialogComponent],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css',
  providers: [DatePipe]
})
export class EmployeeListComponent implements OnInit, OnDestroy {
employees: Employee[] = [];
filtered: Employee[] = [];
subscription!: Subscription;
isDialogOpen = false;
deletingId: string | null = null;
search = '';
department = 'All';
sortBy: 'name' | 'date' | '' = '';
departments = ['All','HR','Engineering','Sales','Marketing'];


constructor(private svc: EmployeeService, 
            private router: Router,
            private toastr: ToastrService
          ) {}


ngOnInit() {
    this.subscription = this.svc.getAll().subscribe(list => {
      this.employees = list;
      this.applyFilters();
    });
  }



ngOnDestroy() {
this.subscription?.unsubscribe();
}


applyFilters() {
  const q = this.search.trim().toLowerCase();
  let out = this.employees.slice();
  if (this.department !== 'All') {
    out = out.filter(e => e.department === this.department);
  }
  if (q) {
    out = out.filter(e => e.name.toLowerCase().includes(q) || e.email.toLowerCase().includes(q));
  }
  if (this.sortBy === 'name') {
  out.sort((a,b) => a.name.localeCompare(b.name));
  } else if (this.sortBy === 'date') {
  out.sort((a,b) => new Date(a.dateOfJoining).getTime() - new Date(b.dateOfJoining).getTime());
  }
  this.filtered = out;
}



  openDeleteDialog(id: string) {
    this.deletingId = id;
    this.isDialogOpen = true;
  }

  confirmDelete() {
    if (this.deletingId !== null) {
      console.log('Delete ID:', this.deletingId);
    this.onDelete(this.deletingId)
    }
    this.isDialogOpen = false;
    this.deletingId = null;
  }

  cancelDelete() {
    this.isDialogOpen = false;
    this.deletingId = null;
  }


  onDelete(id: string) {
    this.svc.delete(id);
    this.toastr.success("Deleted successfully employee with id "+ id)
  }
   onEdit(id: string) {
    this.router.navigate(['/edit', id]);
    }


  exportCsv() {
  exportToCsv('employees.csv', this.filtered.length ? this.filtered : this.employees);
  }


  clearFilters() {
  this.search=''; this.department='All'; this.sortBy=''; this.applyFilters();
  }
}
