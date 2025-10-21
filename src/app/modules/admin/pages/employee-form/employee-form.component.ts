import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, ReactiveFormsModule } from '@angular/forms';
import { EmployeeService } from '../../../../services/employee.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from '../../../../models/employee.model';
import { ToastrService } from 'ngx-toastr';

function uuid() {
  return 'id-' + Math.random().toString(36).substr(2, 9);
}

@Component({
  selector: 'app-employee-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css']
})
export class EmployeeFormComponent {
  headerTitle: string = 'Add Employee';
  form!: FormGroup;
  editingId: string | null = null;
  departments = ['HR', 'Engineering', 'Sales', 'Marketing'];

  constructor(
    private fb: FormBuilder,
    private svc: EmployeeService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr:ToastrService
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      department: ['', Validators.required],
      dateOfJoining: ['', [Validators.required, this.noFutureDateValidator]]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const emp = this.svc.findById(id);
       console.log("emp", emp)
      if (emp) {
        console.log("emp", emp)
        this.editingId = id;
        this.form.patchValue({ ...emp, dateOfJoining: emp.dateOfJoining });
        this.headerTitle = `Edit Employee Details `;
      }
    }
  }

  noFutureDateValidator(control: AbstractControl): ValidationErrors | null {
    const val = control.value;
    if (!val) return null;
    const d = new Date(val);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d > today ? { future: true } : null;
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: Employee = {
      id: this.editingId || uuid(),
      name: this.form.value.name.trim(),
      email: this.form.value.email.trim(),
      department: this.form.value.department,
      dateOfJoining: this.form.value.dateOfJoining
    };

    if (this.editingId) {
      this.svc.update(this.editingId, payload);
      this.toastr.success("Employee details updated successfully")
      
    } else {
      this.svc.add(payload);
       this.toastr.success("Employee added successfully")
    }
   
    this.router.navigate(['/employees/list']);
  }

  cancel() {
    this.router.navigate(['/']);
  }

  get f() {
    return this.form.controls;
  }
  getError(controlName: string, errorKey: string): boolean {
  const control = this.form.get(controlName);
  return !!control?.errors?.[errorKey] && control.touched;
}

}
