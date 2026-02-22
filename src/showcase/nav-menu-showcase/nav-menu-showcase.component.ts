import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { NavMenuComponent } from '../../components/nav-menu/nav-menu.component';
import { NavItem } from '../../components/nav-menu/nav-item.model';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-nav-menu-showcase',
  templateUrl: './nav-menu-showcase.component.html',
  styleUrls: ['./nav-menu-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, NavMenuComponent, CodeComponent]
})
export class NavMenuShowcaseComponent {
  navItems: NavItem[] = [
    { key: 'button', label: 'Button', icon: 'fa-solid fa-toggle-off', description: '' },
    { key: 'card', label: 'Card', icon: 'fa-solid fa-clone', description: '' },
    { key: 'input', label: 'Input', icon: 'fa-solid fa-keyboard', description: '' },
    { key: 'toggle', label: 'Toggle', icon: 'fa-solid fa-toggle-on', description: '' },
  ];
  
  selectedNavItem = signal<NavItem | null>(this.navItems[0]);
  searchTerm = signal('');

  filteredNavItems = computed(() => {
    const term = this.searchTerm().toLowerCase();
    if (!term) return this.navItems;
    return this.navItems.filter(item => item.label.toLowerCase().includes(term));
  });

  navMenuCodeExample = signal<string>(`<crsx-nav-menu 
  [items]="navItems"
  [(isExpanded)]="isNavExpanded"
  expandedWidth="18rem"
  collapsedWidth="6rem"
  [(selectedItem)]="selectedNavItem">
</crsx-nav-menu>`);

  onNavSelect(item: NavItem): void {
    this.selectedNavItem.set(item);
  }

  onSearchChange(term: string): void {
    this.searchTerm.set(term);
  }
}