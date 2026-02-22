import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { ListComponent, ListItem } from '../../components/list/list.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-list-showcase',
  templateUrl: './list-showcase.component.html',
  styleUrls: ['./list-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, ListComponent, CodeComponent]
})
export class ListShowcaseComponent {
  listItems: ListItem[] = [
    { label: 'System Update Available', key: 'update' },
    { label: 'Backup Completed', key: 'backup' },
    { label: 'New Login Detected', key: 'login-1' },
    { label: 'Security Alert: Suspicious Activity', key: 'security-alert' },
    { label: 'Friend Request from John Doe', key: 'friend-request' },
    { label: 'Your monthly report is ready', key: 'report-monthly' },
    { label: 'New message from Jane Smith', key: 'message-1' },
    { label: 'Event Reminder: Project Deadline', key: 'event-reminder' },
  ];

  selectedListItem = signal<ListItem | null>(this.listItems[1]);

  listCodeExample = signal<string>(`<crsx-list
  [items]="listItems"
  [(selectedItem)]="selectedListItem"
  maxHeight="15rem"
  emptyMessage="No notifications found.">
</crsx-list>`);

  onListItemSelect(item: ListItem) {
    this.selectedListItem.set(item);
  }
}
