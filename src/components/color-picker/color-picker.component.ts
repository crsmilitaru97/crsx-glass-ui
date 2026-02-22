import { Component, ChangeDetectionStrategy, input, output, signal, ElementRef, inject, effect, afterNextRender, Injector, Renderer2, computed } from '@angular/core';

let nextId = 0;

const DEFAULT_COLORS = [
  '#ef4444', '#f97316', '#f59e0b', '#eab308',
  '#84cc16', '#22c55e', '#10b981', '#14b8a6',
  '#06b6d4', '#0ea5e9', '#3b82f6', '#6366f1',
  '#8b5cf6', '#a855f7', '#d946ef', '#ec4899',
  '#f43f5e', '#ffffff', '#e2e8f0', '#94a3b8',
  '#64748b', '#334155', '#1e293b', '#0f172a',
  '#000000'
];

@Component({
  selector: 'crsx-color-picker',
  templateUrl: './color-picker.component.html',
  styleUrls: ['./color-picker.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'onDocumentClick($event)',
  },
})
export class ColorPickerComponent {
  private elementRef = inject(ElementRef);
  private injector = inject(Injector);
  private renderer = inject(Renderer2);

  label = input<string>('');
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  value = input<string>('#6366f1');
  colors = input<string[]>(DEFAULT_COLORS);
  showHexInput = input<boolean>(false);
  size = input<'small' | 'medium' | 'large'>('medium');
  colorChange = output<string>();

  isOpen = signal(false);
  selectedColor = signal<string>('#6366f1');
  panelStyle = signal<{ [key: string]: string }>({});

  triggerId = `glass-color-picker-${nextId++}`;

  private panelElement: HTMLElement | null = null;
  private placeholderNode: Comment | null = null;

  private readonly interactionListener = () => this.closeOnInteraction();

  constructor() {
    effect(() => {
      this.selectedColor.set(this.value());
    });

    effect((onCleanup) => {
      onCleanup(() => {
        this.returnPanel();
        document.removeEventListener('scroll', this.interactionListener, true);
        window.removeEventListener('resize', this.interactionListener, true);
      });

      if (this.isOpen()) {
        afterNextRender(() => {
          this.teleportPanel();
          this.updatePanelPosition();
          document.addEventListener('scroll', this.interactionListener, true);
          window.addEventListener('resize', this.interactionListener, true);
        }, { injector: this.injector });
      }
    });
  }

  isLight(color: string): boolean {
    if (!color.startsWith('#') || (color.length !== 7 && color.length !== 4)) return false;

    let hex = color.substring(1);
    if (hex.length === 3) {
      hex = hex.split('').map(char => char + char).join('');
    }

    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    
    return luminance > 0.6;
  }

  closeOnInteraction(): void {
    this.isOpen.set(false);
  }

  togglePicker(): void {
    if (this.loading() || this.disabled()) return;
    this.isOpen.update(open => !open);
  }

  selectColor(color: string): void {
    this.selectedColor.set(color);
    this.colorChange.emit(color);
    if (!this.showHexInput()) {
      this.isOpen.set(false);
    }
  }

  onHexInput(event: Event): void {
    const newColor = (event.target as HTMLInputElement).value;
    this.selectedColor.set(newColor);
    
    const isValidHex = /^#([0-9a-fA-F]{3}){1,2}$/.test(newColor);
    if (isValidHex) {
        this.colorChange.emit(newColor);
    }
  }

  private teleportPanel(): void {
    const panel = this.elementRef.nativeElement.querySelector('.color-picker-panel');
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

  private updatePanelPosition(): void {
    const trigger = this.elementRef.nativeElement.querySelector('.color-picker-trigger') as HTMLElement;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const panelWidth = 236;

    this.panelStyle.set({
      'position': 'fixed',
      'top': `${rect.bottom + 8}px`,
      'left': `${rect.left + rect.width / 2 - panelWidth / 2}px`,
      'width': `${panelWidth}px`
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
