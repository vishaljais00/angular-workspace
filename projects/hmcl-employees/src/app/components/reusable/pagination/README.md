# Reusable Headless Pagination Component

A headless, reusable pagination component that can be used across different parts of the application.

## Features

### 🧠 **Headless Design**
- **Separation of Logic & UI**: Logic handled by `HeadlessPaginationService`, UI by `ReusablePaginationComponent`
- **Reusable Service**: Can be used with custom UI implementations
- **Framework Agnostic Logic**: Service logic can be adapted to other frameworks

### 🎯 **Key Benefits**
- **Highly Configurable**: Page size, visible pages, item type, etc.
- **Reactive**: Uses Angular signals for optimal performance
- **Accessible**: Proper ARIA labels and keyboard navigation
- **Responsive**: Mobile-friendly design
- **TypeScript**: Full type safety

## Usage

### Basic Implementation

```typescript
// In your component
import { ReusablePaginationComponent } from './components/reusable/pagination';

@Component({
  imports: [ReusablePaginationComponent],
  template: `
    <div class="data-list">
      @for (item of paginatedData; track item.id) {
        <div class="item">{{ item.name }}</div>
      }
    </div>

    <app-reusable-pagination
      [totalItems]="totalItems"
      [pageSize]="pageSize"
      [itemType]="'users'"
      (stateChange)="onPaginationChange($event)"
    ></app-reusable-pagination>
  `
})
export class MyListComponent {
  @ViewChild(ReusablePaginationComponent) pagination!: ReusablePaginationComponent;
  
  totalItems = 100;
  pageSize = 10;
  paginatedData: any[] = [];
  
  onPaginationChange(state: PaginationState): void {
    this.paginatedData = this.pagination.getPagedData(this.allData);
  }
}
```

### Advanced Configuration

```html
<app-reusable-pagination
  [totalItems]="totalItems"
  [pageSize]="pageSize"
  [maxVisiblePages]="7"
  [showItemsInfo]="true"
  [showFirstLast]="true"
  [itemType]="'products'"
  (pageChange)="onPageChange($event)"
  (pageSizeChange)="onPageSizeChange($event)"
  (stateChange)="onStateChange($event)"
></app-reusable-pagination>
```

## Input Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `totalItems` | `number` | **Required** | Total number of items to paginate |
| `pageSize` | `number` | `10` | Number of items per page |
| `maxVisiblePages` | `number` | `5` | Maximum page numbers to show |
| `showItemsInfo` | `boolean` | `true` | Show "Showing X to Y of Z items" |
| `showFirstLast` | `boolean` | `true` | Show first/last page buttons |
| `itemType` | `string` | `'items'` | Type of items (for display text) |

## Output Events

| Event | Type | Description |
|-------|------|-------------|
| `pageChange` | `number` | Emitted when page changes |
| `pageSizeChange` | `number` | Emitted when page size changes |
| `stateChange` | `PaginationState` | Emitted when any state changes |

## Methods

### Component Methods
```typescript
// Get paginated data
const pagedData = this.pagination.getPagedData(allData);

// Reset to first page
this.pagination.reset();
```

## Headless Service Usage

For custom UI implementations, use the service directly:

```typescript
import { HeadlessPaginationService, PaginationConfig } from './headless-pagination.service';

@Component({
  providers: [HeadlessPaginationService]
})
export class CustomPaginationComponent {
  constructor(private pagination: HeadlessPaginationService) {
    // Initialize
    this.pagination.initialize({ pageSize: 20 });
    this.pagination.setTotalItems(500);
    
    // Use computed state
    const state = this.pagination.paginationState();
    console.log(state.currentPage, state.totalPages);
    
    // Navigate
    this.pagination.goToPage(5);
    this.pagination.goToNextPage();
  }
}
```

## PaginationState Interface

```typescript
interface PaginationState {
  currentPage: number;      // Current page number
  pageSize: number;         // Items per page
  totalItems: number;       // Total items
  totalPages: number;       // Total pages
  startItem: number;        // First item index (1-based)
  endItem: number;          // Last item index (1-based)
  hasPrevious: boolean;     // Can go to previous page
  hasNext: boolean;         // Can go to next page
  isFirstPage: boolean;     // Is on first page
  isLastPage: boolean;      // Is on last page
}
```

## Examples

### Employee List (Current Implementation)
- Page size: 6 employees per page
- Shows employee count
- Resets pagination on search/filter

### Product Catalog
```typescript
<app-reusable-pagination
  [totalItems]="products.length"
  [pageSize]="12"
  [itemType]="'products'"
  (stateChange)="loadProductPage($event)"
></app-reusable-pagination>
```

### User Management
```typescript
<app-reusable-pagination
  [totalItems]="users.length"
  [pageSize]="25"
  [maxVisiblePages]="10"
  [itemType]="'users'"
  [showFirstLast]="false"
  (stateChange)="updateUsersList($event)"
></app-reusable-pagination>
```

## Styling

The component uses CSS classes that can be customized:

```scss
.reusable-pagination {
  .pagination-controls {
    .pagination-btn {
      // Customize button styles
    }
    
    .pagination-btn.active {
      // Customize active page style
    }
  }
  
  .pagination-info {
    // Customize info text
  }
}
```

## Accessibility

- Keyboard navigation support
- ARIA labels for screen readers
- Focus management
- Semantic HTML structure

## Performance

- Uses Angular signals for reactive updates
- Minimal re-renders
- Efficient page calculations
- Memory efficient data slicing