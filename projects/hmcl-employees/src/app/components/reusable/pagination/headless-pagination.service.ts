import { Injectable, signal, computed } from '@angular/core';

export interface PaginationConfig {
  pageSize: number;
  initialPage?: number;
}

export interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  startItem: number;
  endItem: number;
  hasPrevious: boolean;
  hasNext: boolean;
  isFirstPage: boolean;
  isLastPage: boolean;
}

@Injectable()
export class HeadlessPaginationService {
  // Private signals
  private currentPageSignal = signal<number>(1);
  private pageSizeSignal = signal<number>(10);
  private totalItemsSignal = signal<number>(0);

  // Public readonly signals
  readonly currentPage = this.currentPageSignal.asReadonly();
  readonly pageSize = this.pageSizeSignal.asReadonly();
  readonly totalItems = this.totalItemsSignal.asReadonly();

  // Computed values
  readonly totalPages = computed(() => {
    const total = this.totalItemsSignal();
    const size = this.pageSizeSignal();
    return total === 0 ? 0 : Math.ceil(total / size);
  });

  readonly startItem = computed(() => {
    const current = this.currentPageSignal();
    const size = this.pageSizeSignal();
    const total = this.totalItemsSignal();
    return total === 0 ? 0 : (current - 1) * size + 1;
  });

  readonly endItem = computed(() => {
    const current = this.currentPageSignal();
    const size = this.pageSizeSignal();
    const total = this.totalItemsSignal();
    return Math.min(current * size, total);
  });

  readonly hasPrevious = computed(() => this.currentPageSignal() > 1);
  readonly hasNext = computed(() => this.currentPageSignal() < this.totalPages());
  readonly isFirstPage = computed(() => this.currentPageSignal() === 1);
  readonly isLastPage = computed(() => this.currentPageSignal() === this.totalPages());

  readonly paginationState = computed((): PaginationState => ({
    currentPage: this.currentPageSignal(),
    pageSize: this.pageSizeSignal(),
    totalItems: this.totalItemsSignal(),
    totalPages: this.totalPages(),
    startItem: this.startItem(),
    endItem: this.endItem(),
    hasPrevious: this.hasPrevious(),
    hasNext: this.hasNext(),
    isFirstPage: this.isFirstPage(),
    isLastPage: this.isLastPage()
  }));

  // Methods
  initialize(config: PaginationConfig): void {
    this.pageSizeSignal.set(config.pageSize);
    this.currentPageSignal.set(config.initialPage || 1);
  }

  setTotalItems(total: number): void {
    this.totalItemsSignal.set(total);
    // Reset to first page if current page is invalid
    const maxPages = Math.ceil(total / this.pageSizeSignal());
    if (this.currentPageSignal() > maxPages && maxPages > 0) {
      this.currentPageSignal.set(1);
    }
  }

  setPageSize(size: number): void {
    this.pageSizeSignal.set(size);
    this.currentPageSignal.set(1); // Reset to first page
  }

  goToPage(page: number): boolean {
    const totalPages = this.totalPages();
    if (page >= 1 && page <= totalPages) {
      this.currentPageSignal.set(page);
      return true;
    }
    return false;
  }

  goToFirstPage(): boolean {
    return this.goToPage(1);
  }

  goToLastPage(): boolean {
    return this.goToPage(this.totalPages());
  }

  goToNextPage(): boolean {
    return this.goToPage(this.currentPageSignal() + 1);
  }

  goToPreviousPage(): boolean {
    return this.goToPage(this.currentPageSignal() - 1);
  }

  getPagedData<T>(data: T[]): T[] {
    const start = this.startItem() - 1; // Convert to 0-based index
    const end = this.endItem();
    return data.slice(start, end);
  }

  getVisiblePageNumbers(maxVisible: number = 5): number[] {
    const current = this.currentPageSignal();
    const total = this.totalPages();
    
    if (total <= maxVisible) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }
    
    let start = Math.max(1, current - Math.floor(maxVisible / 2));
    let end = Math.min(total, start + maxVisible - 1);
    
    // Adjust start if we're near the end
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }
    
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }

  reset(): void {
    this.currentPageSignal.set(1);
  }
}