import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { TableColumn } from './table.model';

@Component({
  selector: 'crsx-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableComponent {
  columns = input.required<TableColumn[]>();
  data = input.required<any[]>();
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  selectedRow = input<any | null>(null);
  striped = input<boolean>(false);
  rowHover = input<boolean>(true);
  emptyMessage = input<string>('No records found.');
  rowSelectionChange = output<any>();

  trackByRow(index: number, row: any): any {
    return row.id ?? index;
  }

  getCellValue(row: any, field: string): any {
    return row[field];
  }

  selectRow(row: any): void {
    if (this.loading() || this.disabled()) {
      return;
    }
    this.rowSelectionChange.emit(row);
  }
}
