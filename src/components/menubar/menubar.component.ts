import { Component, ChangeDetectionStrategy, input, signal, ElementRef, inject, effect, afterNextRender, Injector, Renderer2 } from '@angular/core';
import { MenuItem } from './menu-item.model';

@Component({
  selector: 'crsx-menubar',
  templateUrl: './menubar.component.html',
  styleUrls: ['./menubar.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'onDocumentClick($event)',
  },
})
export class MenubarComponent {
  private elementRef = inject(ElementRef);
  private injector = inject(Injector);
  private renderer = inject(Renderer2);

  items = input.required<MenuItem[]>();
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  submenuIcon = input<string>('fa-solid fa-caret-down');

  openMenuIndex = signal<number | null>(null);
  panelStyle = signal<{[key: string]: string}>({});

  private panelElement: HTMLElement | null = null;
  private placeholderNode: Comment | null = null;

  private readonly interactionListener = () => this.closeOnInteraction();

  constructor() {
    effect(() => {
      if (this.disabled()) {
        this.openMenuIndex.set(null);
      }
    });

    effect((onCleanup) => {
      const index = this.openMenuIndex();

      onCleanup(() => {
        this.returnPanel();
        document.removeEventListener('scroll', this.interactionListener, true);
        window.removeEventListener('resize', this.interactionListener, true);
      });

      if (index !== null) {
        afterNextRender(() => {
          this.teleportPanel();
          this.updatePanelPosition(index);
          document.addEventListener('scroll', this.interactionListener, true);
          window.addEventListener('resize', this.interactionListener, true);
        }, { injector: this.injector });
      }
    });
  }

  closeOnInteraction(): void {
    this.openMenuIndex.set(null);
  }

  toggleSubmenu(index: number): void {
    if (this.disabled()) return;
    const item = this.items()[index];
    if (item?.children?.length) {
      this.openMenuIndex.update(current => (current === index ? null : index));
    } else {
      this.openMenuIndex.set(null);
    }
  }

  onSubmenuItemClick(): void {
    if (this.disabled()) return;
    this.openMenuIndex.set(null);
  }

  onDocumentClick(event: MouseEvent): void {
    const clickedInsideMenubar = this.elementRef.nativeElement.contains(event.target as Node);
    const clickedInsidePanel = this.panelElement?.contains(event.target as Node);

    if (this.openMenuIndex() !== null && !clickedInsideMenubar && !clickedInsidePanel) {
      this.openMenuIndex.set(null);
    }
  }

  private teleportPanel(): void {
    if (this.panelElement) return;

    const panel = this.elementRef.nativeElement.querySelector('.submenu-panel');
    if (panel) {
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
      } else if (this.panelElement?.parentNode === document.body) {
          this.renderer.removeChild(document.body, this.panelElement);
          this.panelElement = null;
      }
  }

  private updatePanelPosition(index: number): void {
    const menuItems = this.elementRef.nativeElement.querySelectorAll('.menu-item');
    const trigger = menuItems[index] as HTMLElement;
    if (!trigger || !this.panelElement) return;

    const rect = trigger.getBoundingClientRect();
    this.panelStyle.set({
      'position': 'fixed',
      'top': `${rect.bottom + 8}px`,
      'left': `${rect.left}px`,
    });
  }
}
