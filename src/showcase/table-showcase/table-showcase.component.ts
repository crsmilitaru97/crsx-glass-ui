import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { TableComponent } from '../../components/table/table.component';
import { TableColumn } from '../../components/table/table.model';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-table-showcase',
  templateUrl: './table-showcase.component.html',
  styleUrls: ['./table-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, TableComponent, CodeComponent]
})
export class TableShowcaseComponent {
  tableColumns: TableColumn[] = [
    { field: 'id', header: 'ID', width: '10%' },
    { field: 'name', header: 'Name', width: '30%' },
    { field: 'email', header: 'Email', width: '40%' },
    { field: 'role', header: 'Role', width: '20%' },
  ];

  tableData = [
    { id: 101, name: 'Alice Johnson', email: 'alice.j@example.com', role: 'Admin' },
    { id: 102, name: 'Bob Smith', email: 'bob.smith@example.com', role: 'Developer' },
    { id: 103, name: 'Charlie Brown', email: 'charlie.b@example.com', role: 'Designer' },
    { id: 104, name: 'Diana Prince', email: 'diana.p@example.com', role: 'Manager' },
    { id: 105, name: 'Ethan Hunt', email: 'ethan.h@example.com', role: 'Developer' },
  ];

  selectedTableRow = signal<any | null>(this.tableData[1]);

  tableCodeExample = signal<string>(`<crsx-table 
  [columns]="tableColumns" 
  [data]="tableData"
  [(selectedRow)]="selectedRow"
  [striped]="true"
  [rowHover]="true"
  emptyMessage="No users found.">
</crsx-table>`);

  onTableRowSelect(row: any) {
    this.selectedTableRow.set(row);
  }
}
