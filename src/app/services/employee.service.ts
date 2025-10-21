import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Employee } from '../models/employee.model';

const STORAGE_KEY = 'employees_v1';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private employees$: BehaviorSubject<Employee[]>;

  constructor() {
    const raw = localStorage.getItem(STORAGE_KEY);
    const arr: Employee[] = raw ? JSON.parse(raw) : [];
    this.employees$ = new BehaviorSubject<Employee[]>(arr);
  }

  getAll(): Observable<Employee[]> {
    return this.employees$.asObservable();
  }

  private persist(arr: Employee[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    this.employees$.next(arr);
  }

  add(emp: Employee) {
    const arr = [...this.employees$.value, emp];
    this.persist(arr);
  }

  update(id: string, changes: Partial<Employee>) {
    const arr = this.employees$.value.map(e => e.id === id ? { ...e, ...changes } : e);
    this.persist(arr);
  }

  delete(id: string) {
    const arr = this.employees$.value.filter(e => e.id !== id);
    this.persist(arr);
  }

  findById(id: string) {
    return this.employees$.value.find(e => e.id === id) || null;
  }

  replaceAll(list: Employee[]) {
    this.persist(list);
  }
}
