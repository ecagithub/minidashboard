import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  @Input() isMobile = false;
  @Input() isSidebarVisible = true; 
  @Output() closeSidebar = new EventEmitter<void>(); 
  constructor(private router:Router){}
  isCollapsed = false;
  expandedMenus: Set<string> = new Set();
  menuItems = [
    {
      title: 'Dashboard',
      icon: 'fa-solid fa-gauge',
      route: '/',
    },
    {
      title: 'Employees',
      icon: 'fa-solid fa-users',
      children: [
        { title: 'List Employees', route: '/employees/list', icon: 'fa-solid fa-list' },
        { title: 'Add Employee', route: '/employees/add', icon: 'fa-solid fa-user-plus' },
      ],
    },
    
  ];

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
  onParentLinkClick(item: any) {
  if (item.route) {
    this.router.navigate([item.route]);
    if (this.isMobile) {
      this.closeSidebar.emit();
    }
  } else if (item.children) {
    this.toggleMenu(item.title);
  }
}

  toggleMenu(title: string) {
    if (this.expandedMenus.has(title)) this.expandedMenus.delete(title);
    else this.expandedMenus.add(title);
  }

  isExpanded(title: string): boolean {
    return this.expandedMenus.has(title);
  }
  onLinkClick() {
    if (this.isMobile) {
      this.closeSidebar.emit();
    }
  }
}
