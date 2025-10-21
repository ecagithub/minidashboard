import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../components/header/header.component';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-admin-layout',
  imports: [HeaderComponent, SidebarComponent, CommonModule, RouterModule],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.css'
})
export class AdminLayoutComponent {
  isSidebarVisible = window.innerWidth >= 1024;
  isMobile = window.innerWidth < 1024;

  ngOnInit() {
    this.updateScreenState();
    window.addEventListener('resize', () => this.updateScreenState());
  }

  @HostListener('window:resize')
  onResize() {
    this.updateScreenState();
  }

  private updateScreenState() {
    this.isMobile = window.innerWidth < 1024;
    this.isSidebarVisible = !this.isMobile; // hide on mobile, show on desktop
  }

  toggleSidebar() {
    this.isSidebarVisible = !this.isSidebarVisible;
  }
}
