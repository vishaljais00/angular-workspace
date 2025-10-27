import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, OnChanges, SimpleChanges, inject, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeadlessPaginationService, PaginationConfig, PaginationState } from './headless-pagination.service';

@Component({
  selector: 'app-reusable-pagination',
  standalone: true,
  imports: [CommonModule],
  providers: [HeadlessPaginationService],
  templateUrl: './reusable-pagination.component.html',
  styleUrl: './reusable-pagination.component.scss'
})
export class ReusablePaginationComponent implements OnInit, OnDestroy, OnChanges {
  private paginationService = inject(HeadlessPaginationService);

  // Inputs
  @Input({ required: true }) totalItems!: number;
  @Input() pageSize: number = 10;
  @Input() maxVisiblePages: number = 5;
  @Input() showItemsInfo: boolean = true;
  @Input() showFirstLast: boolean = true;
  @Input() itemType: string = 'items';

  // Outputs
  @Output() pageChange = new EventEmitter<number>();
  @Output() pageSizeChange = new EventEmitter<number>();
  @Output() stateChange = new EventEmitter<PaginationState>();

  // Expose service state
  readonly paginationState = this.paginationService.paginationState;

  constructor() {
    // Effect to emit state changes
    effect(() => {
      const state = this.paginationState();
      this.stateChange.emit(state);
    });

    // Effect to emit page changes
    effect(() => {
      const currentPage = this.paginationService.currentPage();
      this.pageChange.emit(currentPage);
    });
  }

  ngOnInit(): void {
    // Initialize pagination service
    const config: PaginationConfig = {
      pageSize: this.pageSize,
      initialPage: 1
    };
    this.paginationService.initialize(config);
    this.paginationService.setTotalItems(this.totalItems);
  }

  ngOnDestroy(): void {
    // Clean up is handled automatically by signals
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.paginationService) {
      if (changes['totalItems']) {
        this.paginationService.setTotalItems(this.totalItems);
      }
      if (changes['pageSize'] && this.paginationService.pageSize() !== this.pageSize) {
        this.paginationService.setPageSize(this.pageSize);
        this.pageSizeChange.emit(this.pageSize);
      }
    }
  }

  onPageClick(page: number): void {
    this.paginationService.goToPage(page);
  }

  onFirstPage(): void {
    this.paginationService.goToFirstPage();
  }

  onLastPage(): void {
    this.paginationService.goToLastPage();
  }

  onNextPage(): void {
    this.paginationService.goToNextPage();
  }

  onPreviousPage(): void {
    this.paginationService.goToPreviousPage();
  }

  getVisiblePages(): number[] {
    return this.paginationService.getVisiblePageNumbers(this.maxVisiblePages);
  }

  // Utility method for external components to get paged data
  getPagedData<T>(data: T[]): T[] {
    return this.paginationService.getPagedData(data);
  }

  // Method to reset pagination
  reset(): void {
    this.paginationService.reset();
  }
}