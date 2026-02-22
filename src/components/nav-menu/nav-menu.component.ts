import { Component, ChangeDetectionStrategy, input, signal, viewChildren, ElementRef, effect, afterNextRender, inject, Injector, output, computed, model } from '@angular/core';
import { NavItem } from './nav-item.model';
import { InputComponent } from '../input/input.component';

@Component({
  selector: 'crsx-nav-menu',
  templateUrl: './nav-menu.component.html',
  styleUrls: ['./nav-menu.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [InputComponent]
})
export class NavMenuComponent {
  items = input.required<NavItem[]>();
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  selectedItem = input<NavItem | null>(null);
  selectionChange = output<NavItem>();
  
  headerIcon = input<string>('fa-solid fa-layer-group');
  headerTitle = input<string>('CRSX Glass UI');
  showHeader = input<boolean>(true);

  showUserProfile = input<boolean>(true);
  
  collapsedWidth = input<string>('5.5rem');
  expandedWidth = input<string>('16rem');

  isExpanded = model(true);

  showSearch = input<boolean>(false);
  searchTermChange = output<string>();

  isSearchVisible = signal(false);
  indicatorStyle = signal<{ [key: string]: string }>({});
  
  private navItemElements = viewChildren<ElementRef>('navItem');
  private injector = inject(Injector);

  selectedIndex = computed(() => {
    const currentItem = this.selectedItem();
    if (!currentItem) return -1;
    return this.items().findIndex(item => item.key === currentItem.key);
  });
  
  isSearchInputVisible = computed(() => this.isExpanded() && this.isSearchVisible());

  constructor() {
    effect(() => {
      this.selectedIndex(); 
      this.navItemElements();
      const expanded = this.isExpanded();

      if (!expanded) {
        this.isSearchVisible.set(false);
      }

      afterNextRender(() => {
        this.updateIndicatorStyle();
      }, { injector: this.injector });
    });
  }

  selectItem(item: NavItem): void {
    if (this.loading() || this.disabled() || item.disabled) {
      return;
    }
    this.selectionChange.emit(item);
  }

  toggleExpansion(): void {
    if (this.loading() || this.disabled()) {
      return;
    }
    this.isExpanded.update(expanded => !expanded);
    setTimeout(() => this.updateIndicatorStyle(), 300);
  }

  toggleSearch(): void {
    if (this.loading() || this.disabled()) return;
    this.isSearchVisible.update(v => !v);
  }

  onSearchInput(term: string): void {
    this.searchTermChange.emit(term);
  }

  updateIndicatorStyle(): void {
    const navItems = this.navItemElements();
    const activeIndex = this.selectedIndex();

    if (this.loading() || navItems.length === 0 || activeIndex < 0 || activeIndex >= navItems.length) {
      this.indicatorStyle.set({ opacity: '0' });
      return;
    };

    const activeItemElement = navItems[activeIndex].nativeElement as HTMLElement;
    const top = activeItemElement.offsetTop;
    const height = activeItemElement.offsetHeight;

    this.indicatorStyle.set({
      opacity: '1',
      transform: `translateY(${top}px)`,
      height: `${height}px`,
    });
  }
}