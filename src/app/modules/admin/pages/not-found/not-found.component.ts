import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-not-found',
  imports: [],
  template: `
 <div class="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-[var(--color-bg-light)] to-[var(--color-bg-header)] dark:from-[var(--color-bg-dark)] dark:to-[var(--color-bg-header)] transition-colors duration-300">
  <div class="bg-[var(--color-bg-sidebar)] shadow-xl rounded-2xl p-10 max-w-md text-center border border-[var(--color-text)]/20 transition-colors duration-300">

    <!-- Icon -->
    <div class="flex justify-center mb-6">
      <div class="bg-yellow-100 text-yellow-500 rounded-full p-5">
        <i class="fas fa-exclamation-circle text-4xl"></i>
      </div>
    </div>

    <h1 class="text-6xl font-extrabold text-[var(--color-text)] mb-4">404</h1>
    <h2 class="text-2xl font-semibold text-[var(--color-text)]/80 mb-4">Page Not Found</h2>
    <p class="text-[var(--color-text)]/60 mb-8">
      The page you are looking for might have been removed, renamed, or is temporarily unavailable.
    </p>

    <button
      (click)="goHome()"
      class="bg-[var(--color-bg-header)] text-[var(--color-text)] font-semibold px-6 py-3 rounded-lg shadow hover:bg-[var(--color-bg-sidebar)] transition-all duration-200">
      ← Go Back to Dashboard
    </button>
    
  </div>
</div>


  `,
  styleUrl: './not-found.component.css'
})
export class NotFoundComponent {
  constructor(private router:Router){}
  goHome(){
    this.router.navigate(['/'])
  }

}
