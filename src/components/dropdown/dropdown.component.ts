import { Component, ChangeDetectionStrategy, input, output, signal, ElementRef, inject, effect, afterNextRender, Injector, Renderer2, computed } from '@angular/core';

let nextId = 0;

@Component({
  selector: 'crsx-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'onDocumentClick($event)',
  },
})
export class DropdownComponent {
  private elementRef = inject(ElementRef);
  private injector = inject(Injector);
  private renderer = inject(Renderer2);

  options = input.required<string[]>();
  placeholder = input<string>('Select an option');
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  label = input<string>('');
  multiple = input<boolean>(false);
  selection = input<string | string[] | undefined>();
  panelMaxHeight = input<string>('250px');
  filter = input<boolean>(false);
  filterPlaceholder = input<string>('Search...');
  emptyMessage = input<string>('No options found');
  showClear = input<boolean>(false);
  selectionChange = output<string | string[]>();

  isOpen = signal(false);
  filterTerm = signal('');
  panelStyle = signal<{[key: string]: string}>({});
  
  triggerId = `glass-dropdown-${nextId++}`;

  private panelElement: HTMLElement | null = null;
  private placeholderNode: Comment | null = null;

  private readonly resizeListener = () => this.updatePanelPosition();
  private readonly scrollListener = () => this.closePanel();

  displayLabel = computed(() => {
    const currentSelection = this.selection();
    if (this.multiple()) {
      if (!Array.isArray(currentSelection) || currentSelection.length === 0) {
        return this.placeholder();
      }
      if (currentSelection.length === 1) {
        return currentSelection[0];
      }
      return `${currentSelection.length} items selected`;
    }
    return typeof currentSelection === 'string' && currentSelection ? currentSelection : this.placeholder();
  });

  filteredOptions = computed(() => {
    const term = this.filterTerm().toLowerCase();
    if (!term) {
      return this.options();
    }
    return this.options().filter(opt => opt.toLowerCase().includes(term));
  });

  isClearable = computed(() => {
    const currentSelection = this.selection();
    return this.showClear() && !this.disabled() && !this.loading() && (
      (typeof currentSelection === 'string' && currentSelection !== '') ||
      (Array.isArray(currentSelection) && currentSelection.length > 0)
    );
  });

  constructor() {
    effect((onCleanup) => {
      if (this.isOpen()) {
        afterNextRender(() => {
          this.teleportPanel();
          requestAnimationFrame(() => this.updatePanelPosition());
          window.addEventListener('resize', this.resizeListener, true);
          document.addEventListener('scroll', this.scrollListener, true);
        }, { injector: this.injector });

        onCleanup(() => {
          this.returnPanel();
          window.removeEventListener('resize', this.resizeListener, true);
          document.removeEventListener('scroll', this.scrollListener, true);
        });
      } else {
        this.filterTerm.set('');
      }
    });
  }

  isOptionSelected(option: string): boolean {
    const currentSelection = this.selection();
    if (this.multiple()) {
      return Array.isArray(currentSelection) && currentSelection.includes(option);
    }
    return currentSelection === option;
  }

  closePanel(): void {
    if (this.isOpen()) {
      this.isOpen.set(false);
    }
  }

  toggleDropdown(): void {
    if (this.loading() || this.disabled()) return;
    this.isOpen.update(open => !open);
  }

  onFilterInput(event: Event) {
    this.filterTerm.set((event.target as HTMLInputElement).value);
  }

  clearSelection(event: MouseEvent): void {
    event.stopPropagation();
    if (this.multiple()) {
      this.selectionChange.emit([]);
    } else {
      this.selectionChange.emit(undefined);
    }
  }

  selectOption(option: string): void {
    if (this.multiple()) {
      const currentSelection = (this.selection() as string[]) || [];
      const newSelection = [...currentSelection];
      const index = newSelection.indexOf(option);
      if (index > -1) {
        newSelection.splice(index, 1);
      } else {
        newSelection.push(option);
      }
      this.selectionChange.emit(newSelection);
    } else {
      this.selectionChange.emit(option);
      this.isOpen.set(false);
    }
  }

  private teleportPanel(): void {
    const panel = this.elementRef.nativeElement.querySelector('.dropdown-panel');
    if (panel && !this.panelElement) {
        this.panelElement = panel;
        this.placeholderNode = this.renderer.createComment('');
        this.renderer.insertBefore(this.panelElement.parentNode, this.placeholderNode, this.panelElement);
        this.renderer.appendChild(document.body, this.panelElement);
    }
  }

  private returnPanel(): void {
      if (this.panelElement && this.placeholderNode) {
          const parent = this.placeholderNode.parentNode;
          if (parent) {
              this.renderer.insertBefore(parent, this.panelElement, this.placeholderNode);
              this.renderer.removeChild(parent, this.placeholderNode);
          } else if (this.panelElement.parentNode === document.body) {
              this.renderer.removeChild(document.body, this.panelElement);
          }
          this.panelElement = null;
          this.placeholderNode = null;
      }
  }

  updatePanelPosition(): void {
    const trigger = this.elementRef.nativeElement.querySelector('.dropdown-trigger') as HTMLElement;
    if (!trigger || !this.panelElement) return;

    const rect = trigger.getBoundingClientRect();
    this.panelStyle.set({
      'top': `${rect.bottom + 8}px`,
      'left': `${rect.left}px`,
      'width': `${rect.width}px`,
    });
  }

  onDocumentClick(event: MouseEvent): void {
    const clickedInsideTrigger = this.elementRef.nativeElement.contains(event.target);
    const clickedInsidePanel = this.panelElement?.contains(event.target as Node);

    if (this.isOpen() && !clickedInsideTrigger && !clickedInsidePanel) {
      this.isOpen.set(false);
    }
  }
}
