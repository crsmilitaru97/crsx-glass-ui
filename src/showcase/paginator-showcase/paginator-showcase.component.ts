import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { PaginatorComponent } from '../../components/paginator/paginator.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-paginator-showcase',
  templateUrl: './paginator-showcase.component.html',
  styleUrls: ['./paginator-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, PaginatorComponent, CodeComponent]
})
export class PaginatorShowcaseComponent {
  paginatorPage = signal(5);
  paginatorTotalRecords = 120;

  paginatorCodeExample = signal<string>(`<crsx-paginator
  [totalRecords]="totalRecords"
  [rows]="10"
  [(currentPage)]="currentPage"
  [pageRangeDisplayed]="3"
  [showFirstLastButtons]="false">
</crsx-paginator>`);

  onPageChange(page: number) {
    this.paginatorPage.set(page);
  }
}
