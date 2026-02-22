import {
  Component,
  ChangeDetectionStrategy,
  contentChildren,
  input,
  signal,
  effect,
  viewChildren,
  ElementRef,
  afterNextRender,
  Injector,
  inject,
} from '@angular/core';
import { TabComponent } from '../tab/tab.component';

@Component({
  selector: 'crsx-tab-view',
  templateUrl: './tab-view.component.html',
  styleUrls: ['./tab-view.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabViewComponent {
  tabs = contentChildren(TabComponent);
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  tabPadding = input<string>();

  activeTabIndex = signal(0);
  indicatorStyle = signal<{ [key: string]: string }>({});

  private tabHeaderElements = viewChildren<ElementRef>('tabHeader');
  private injector = inject(Injector);

  constructor() {
    effect(() => {
      this.tabs().forEach((tab, index) => {
        tab.active.set(index === this.activeTabIndex());
      });

      afterNextRender(() => {
        this.updateIndicatorStyle();
      }, { injector: this.injector });

    }, { allowSignalWrites: true });
  }

  selectTab(index: number): void {
    if (this.loading() || this.disabled()) return;
    this.activeTabIndex.set(index);
  }

  updateIndicatorStyle(): void {
    const tabElements = this.tabHeaderElements();
    const activeIndex = this.activeTabIndex();

    if (this.loading() || tabElements.length === 0 || tabElements.length <= activeIndex) {
      this.indicatorStyle.set({ opacity: '0' });
      return;
    };

    const activeTabElement = tabElements[activeIndex].nativeElement as HTMLElement;

    this.indicatorStyle.set({
      opacity: '1',
      transform: `translateX(${activeTabElement.offsetLeft}px)`,
      width: `${activeTabElement.offsetWidth}px`,
    });
  }

  onWheel(event: WheelEvent): void {
    const target = event.currentTarget as HTMLElement;
    if (event.deltaY !== 0) {
      event.preventDefault();
      target.scrollLeft += event.deltaY;
    }
  }
}
