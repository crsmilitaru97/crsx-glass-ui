import { Component, ChangeDetectionStrategy, ViewEncapsulation, signal, computed } from '@angular/core';
import { NavItem } from './components/nav-menu/nav-item.model';
import { CardComponent } from './components/card/card.component';
import { InputComponent } from './components/input/input.component';
import { NavMenuComponent } from './components/nav-menu/nav-menu.component';

// Showcase Components
import { AboutShowcaseComponent } from './showcase/about-showcase/about-showcase.component';
import { AvatarShowcaseComponent } from './showcase/avatar-showcase/avatar-showcase.component';
import { ButtonShowcaseComponent } from './showcase/button-showcase/button-showcase.component';
import { CalendarShowcaseComponent } from './showcase/calendar-showcase/calendar-showcase.component';
import { CardShowcaseComponent } from './showcase/card-showcase/card-showcase.component';
import { ChatShowcaseComponent } from './showcase/chat-showcase/chat-showcase.component';
import { CheckboxShowcaseComponent } from './showcase/checkbox-showcase/checkbox-showcase.component';
import { CodeShowcaseComponent } from './showcase/code-showcase/code-showcase.component';
import { ColorPickerShowcaseComponent } from './showcase/color-picker-showcase/color-picker-showcase.component';
import { DropdownShowcaseComponent } from './showcase/dropdown-showcase/dropdown-showcase.component';
import { GroupShowcaseComponent } from './showcase/group-showcase/group-showcase.component';
import { HourglassShowcaseComponent } from './showcase/hourglass-showcase/hourglass-showcase.component';
import { InputShowcaseComponent } from './showcase/input-showcase/input-showcase.component';
import { ListShowcaseComponent } from './showcase/list-showcase/list-showcase.component';
import { MenubarShowcaseComponent } from './showcase/menubar-showcase/menubar-showcase.component';
import { MessageShowcaseComponent } from './showcase/message-showcase/message-showcase.component';
import { ModalShowcaseComponent } from './showcase/modal-showcase/modal-showcase.component';
import { NavMenuShowcaseComponent } from './showcase/nav-menu-showcase/nav-menu-showcase.component';
import { PaginatorShowcaseComponent } from './showcase/paginator-showcase/paginator-showcase.component';
import { ProgressShowcaseComponent } from './showcase/progress-showcase/progress-showcase.component';
import { SpinnerShowcaseComponent } from './showcase/spinner-showcase/spinner-showcase.component';
import { SwitchShowcaseComponent } from './showcase/switch-showcase/switch-showcase.component';
import { TabViewShowcaseComponent } from './showcase/tab-view-showcase/tab-view-showcase.component';
import { TableShowcaseComponent } from './showcase/table-showcase/table-showcase.component';
import { ToggleShowcaseComponent } from './showcase/toggle-showcase/toggle-showcase.component';

@Component({
  selector: 'crsx-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css', './styles.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [
    CardComponent, InputComponent, NavMenuComponent,
    AboutShowcaseComponent, AvatarShowcaseComponent, ButtonShowcaseComponent,
    CalendarShowcaseComponent, CardShowcaseComponent, ChatShowcaseComponent,
    CheckboxShowcaseComponent, CodeShowcaseComponent, ColorPickerShowcaseComponent,
    DropdownShowcaseComponent, GroupShowcaseComponent, HourglassShowcaseComponent,
    InputShowcaseComponent, ListShowcaseComponent, MenubarShowcaseComponent,
    MessageShowcaseComponent, ModalShowcaseComponent, NavMenuShowcaseComponent,
    PaginatorShowcaseComponent, ProgressShowcaseComponent, SpinnerShowcaseComponent,
    SwitchShowcaseComponent, TabViewShowcaseComponent, TableShowcaseComponent,
    ToggleShowcaseComponent
  ]
})
export class AppComponent {
  title = 'CRSX GlassUI';
  
  readonly navItems: NavItem[] = [
    { key: 'button', label: 'Button', icon: 'fa-solid fa-toggle-off', description: 'A versatile button component with multiple styles and states.' },
    { key: 'card', label: 'Card', icon: 'fa-solid fa-clone', description: 'A container with the glassmorphism effect, perfect for holding content.' },
    { key: 'input', label: 'Input', icon: 'fa-solid fa-keyboard', description: 'Form input fields with support for icons, loading, and disabled states.' },
    { key: 'toggle', label: 'Toggle', icon: 'fa-solid fa-toggle-on', description: 'A sleek switch to turn settings on or off.' },
    { key: 'checkbox', label: 'Checkbox', icon: 'fa-solid fa-check-square', description: 'A standard checkbox for user selections.' },
    { key: 'dropdown', label: 'Dropdown', icon: 'fa-solid fa-caret-down', description: 'A feature-rich dropdown with single and multi-select capabilities.' },
    { key: 'color-picker', label: 'Color Picker', icon: 'fa-solid fa-palette', description: 'An interactive component for selecting colors from a palette or RGB values.' },
    { key: 'menubar', label: 'Menubar', icon: 'fa-solid fa-bars', description: 'A classic menubar for application navigation and commands.' },
    { key: 'nav-menu', label: 'Nav Menu', icon: 'fa-solid fa-compass', description: 'A collapsible navigation menu for primary application routing.' },
    { key: 'tab-view', label: 'Tab View', icon: 'fa-solid fa-window-restore', description: 'Organize content into switchable tabs for a clean interface.' },
    { key: 'calendar', label: 'Calendar', icon: 'fa-solid fa-calendar-days', description: 'A date-picker component for selecting days, months, and years.' },
    { key: 'list', label: 'List', icon: 'fa-solid fa-list', description: 'A simple and elegant list for displaying selectable items.' },
    { key: 'switch', label: 'Switch', icon: 'fa-solid fa-sliders', description: 'A two-option switch, ideal for toggling between settings like monthly/yearly.' },
    { key: 'table', label: 'Table', icon: 'fa-solid fa-table', description: 'Display and interact with tabular data in a clean, modern style.' },
    { key: 'avatar', label: 'Avatar', icon: 'fa-solid fa-user-circle', description: 'Display user profile pictures, icons, or initials with various shapes and sizes.' },
    { key: 'spinner', label: 'Spinner', icon: 'fa-solid fa-spinner', description: 'A loading indicator to provide feedback during asynchronous operations.' },
    { key: 'hourglass', label: 'Hourglass', icon: 'fa-solid fa-hourglass-half', description: 'A rotating hourglass animation with falling sand, perfect for loading states.' },
    { key: 'progress', label: 'Progress', icon: 'fa-solid fa-percent', description: 'Visualize the progress of an operation with a customizable progress bar.' },
    { key: 'paginator', label: 'Paginator', icon: 'fa-solid fa-ellipsis-h', description: 'A UI component for navigating through pages of data.' },
    { key: 'modal', label: 'Modal', icon: 'fa-solid fa-window-maximize', description: 'A dialog window that appears on top of the main content.' },
    { key: 'chat', label: 'Chat', icon: 'fa-solid fa-comments', description: 'A complete chat interface component for messaging applications.' },
    { key: 'message', label: 'Message', icon: 'fa-solid fa-info-circle', description: 'Display inline messages with different severity levels (info, success, etc.).' },
    { key: 'group', label: 'Group', icon: 'fa-solid fa-box-archive', description: 'A container component to visually group related UI elements.' },
    { key: 'code', label: 'Code', icon: 'fa-solid fa-code', description: 'Display and edit blocks of syntax-highlighted code.' },
  ];

  readonly aboutNavItem: NavItem = { key: 'about', label: 'About', icon: 'fa-solid fa-info-circle', description: 'Learn more about the CRSX Glass UI project.' };

  selectedNavItem = signal<NavItem>(this.navItems[0]);
  searchTerm = signal('');
  isNavMenuExpanded = signal(true);

  filteredNavItems = computed(() => {
    const term = this.searchTerm().toLowerCase();
    if (!term) return this.navItems;
    return this.navItems.filter(item => item.label.toLowerCase().includes(term));
  });

  onNavSelect(item: NavItem): void {
    this.selectedNavItem.set(item);
  }

  selectAbout(): void {
    this.selectedNavItem.set(this.aboutNavItem);
  }

  onSearchChange(term: string): void {
    this.searchTerm.set(term);
  }
}