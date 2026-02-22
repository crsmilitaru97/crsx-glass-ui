import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { MenubarComponent } from '../../components/menubar/menubar.component';
import { MenuItem } from '../../components/menubar/menu-item.model';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-menubar-showcase',
  templateUrl: './menubar-showcase.component.html',
  styleUrls: ['./menubar-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, MenubarComponent, CodeComponent]
})
export class MenubarShowcaseComponent {
  menuItems: MenuItem[] = [
    {
      label: 'File',
      icon: 'fa-regular fa-file',
      children: [
        { label: 'New File', icon: 'fa-solid fa-file-circle-plus' },
        { label: 'New Window' },
        { label: 'Open...' },
        { label: 'Save', icon: 'fa-solid fa-download' },
        { label: 'Save As...' },
      ],
    },
    {
      label: 'Edit',
      icon: 'fa-solid fa-pencil',
      children: [
        { label: 'Cut', icon: 'fa-solid fa-scissors' },
        { label: 'Copy', icon: 'fa-regular fa-copy' },
        { label: 'Paste', icon: 'fa-regular fa-paste' },
      ],
    },
    { label: 'Selection' },
    { label: 'View' },
    { label: 'Help' },
  ];

  menubarCodeExample = signal<string>(`<crsx-menubar [items]="menuItems" submenuIcon="fa-solid fa-chevron-down"></crsx-menubar>`);
}
