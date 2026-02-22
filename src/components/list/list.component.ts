import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

export interface ListItem {
  label: string;
  key: string | number;
}

@Component({
  selector: 'crsx-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListComponent {
  items = input.required<ListItem[]>();
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  selectedItem = input<ListItem | null>(null);
  maxHeight = input<string>('20rem');
  emptyMessage = input<string>('No items found.');
  selectionChange = output<ListItem>();

  selectItem(item: ListItem): void {
    if (this.loading() || this.disabled()) return;
    this.selectionChange.emit(item);
  }
}
