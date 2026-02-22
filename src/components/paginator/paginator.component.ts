import { Component, ChangeDetectionStrategy, input, output, computed } from '@angular/core';

@Component({
  selector: 'crsx-paginator',
  templateUrl: './paginator.component.html',
  styleUrls: ['./paginator.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginatorComponent {
  totalRecords = input.required<number>();
  rows = input<number>(10);
  currentPage = input<number>(1);
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  pageRangeDisplayed = input<number>(5);
  showFirstLastButtons = input<boolean>(true);
  showPrevNextButtons = input<boolean>(true);
  pageChange = output<number>();

  totalPages = computed(() => {
    return Math.ceil(this.totalRecords() / this.rows());
  });

  pageNumbers = computed<(number | string)[]>(() => {
    const total = this.totalPages();
    const current = this.currentPage();
    const range = this.pageRangeDisplayed(); 
    
    if (total <= range + 2) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    const pages: (number | string)[] = [];
    const sidePages = Math.floor((range - 1) / 2);

    if (current <= range - sidePages) {
      pages.push(...Array.from({ length: range }, (_, i) => i + 1));
      pages.push('...');
      pages.push(total);
    } else if (current + sidePages >= total) {
      pages.push(1);
      pages.push('...');
      pages.push(...Array.from({ length: range }, (_, i) => total - range + 1 + i));
    } else {
      pages.push(1);
      pages.push('...');
      for (let i = current - sidePages; i <= current + sidePages; i++) {
        pages.push(i);
      }
      pages.push('...');
      pages.push(total);
    }
    
    return pages;
  });

  goToPage(page: number | string): void {
    if (this.loading() || this.disabled() || typeof page !== 'number' || page < 1 || page > this.totalPages()) {
      return;
    }
    this.pageChange.emit(page);
  }

  goToFirstPage(): void {
    this.goToPage(1);
  }

  goToPreviousPage(): void {
    this.goToPage(this.currentPage() - 1);
  }

  goToNextPage(): void {
    this.goToPage(this.currentPage() + 1);
  }

  goToLastPage(): void {
    this.goToPage(this.totalPages());
  }
}
