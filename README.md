# Angular Monorepo

A modern Angular monorepo containing multiple applications, built with [Angular CLI](https://github.com/angular/angular-cli) version 20.3.5.

## 📋 Overview

This is a monorepo workspace that houses multiple Angular applications under a single repository. The workspace is configured to share dependencies and build configurations while maintaining separate, independent applications.

## 🏗️ Project Structure

```
angular-monorepo/
├── projects/
│   ├── app-one/           # First Angular application
│   │   ├── src/
│   │   │   ├── app/       # App component and routing
│   │   │   ├── index.html
│   │   │   ├── main.ts
│   │   │   └── styles.css
│   │   ├── public/        # Static assets
│   │   ├── tsconfig.app.json
│   │   └── tsconfig.spec.json
│   └── app-two/           # Second Angular application
│       ├── src/
│       │   ├── app/       # App component and routing
│       │   ├── index.html
│       │   ├── main.ts
│       │   └── styles.css
│       ├── public/        # Static assets
│       ├── tsconfig.app.json
│       └── tsconfig.spec.json
├── angular.json           # Workspace configuration
├── package.json           # Shared dependencies
└── tsconfig.json          # Root TypeScript configuration
```

## 🚀 Applications

### App One - Employee Management System
- **Location**: `projects/app-one`
- **Type**: Angular Elements Web Component
- **Custom Element**: `<my-angular-widget>`
- **Purpose**: Full-featured employee management system with CRUD operations
- **Routing**: Hash-based routing for web component compatibility

#### Features
- **Employee List**: View all employees in a responsive table
- **Employee Details**: Beautiful card-based detail view with avatar and formatted information
- **Add Employee**: Form to create new employee records
- **Edit Employee**: Form to update existing employee information
- **Delete Employee**: Remove employees with confirmation
- **Widget Props System**: Accepts external configuration via HTML attributes
- **Widget Info Page**: Displays all widget properties and configuration
- **Dynamic Navigation**: Smart routing based on `href` prop (internal routes, external URLs, or default)

#### Components
- `EmployeeListComponent` - Main list view with table and actions
- `EmployeeViewComponent` - Detailed view of a single employee
- `EmployeeAddComponent` - Form for adding new employees
- `EmployeeEditComponent` - Form for editing existing employees
- `WidgetInfoComponent` - Displays widget properties and configuration

#### Services
- `EmployeeService` - Manages employee data with Angular signals
- `WidgetPropsService` - Manages widget configuration, href, and id props

#### Data Model
```typescript
interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  salary: number;
  hireDate: string;
}
```

#### Widget Props
The widget accepts the following props from the host HTML:

- **config** (JSON string): Widget configuration object
  ```typescript
  interface WidgetConfig {
    theme?: string;        // e.g., "dark", "light"
    language?: string;     // e.g., "en", "es"
    maxItems?: number;     // Maximum items to display
    features?: string[];   // Enabled features
    [key: string]: any;    // Dynamic properties
  }
  ```
- **href** (string): Navigation target (internal route, external URL, or empty for default)
- **id** (string): Unique widget identifier

Example usage:
```html
<my-angular-widget 
  id="employee-widget-1"
  config='{"theme":"dark","language":"en","features":["crud","search"]}'
  href="/employees">
</my-angular-widget>
```

### App Two
- **Location**: `projects/app-two`
- **Purpose**: Second Angular application in the monorepo
- **Selector**: `app-root`
- **Status**: Placeholder for future development

### HMCL Employees
- **Location**: `projects/hmcl-employees`
- **Type**: Standard Angular Application (SPA)
- **Styling**: SCSS (Sass)
- **Selector**: `app-root`
- **Purpose**: New employee management application for HMCL
- **Status**: Fresh setup, ready for development

#### Features
- ✅ SCSS for advanced styling capabilities
- ✅ Routing enabled
- ✅ Standalone components architecture
- ✅ Build configurations (dev, production, UAT)
- ✅ Base href support for subdirectory deployment

## 🛠️ Technology Stack

- **Angular**: v20.3.0 (Standalone Components)
- **Angular Elements**: Web Component support via `@angular/elements`
- **TypeScript**: v5.9.2 (Strict mode enabled)
- **RxJS**: v7.8.0
- **Angular Signals**: Reactive state management
- **Angular Router**: Hash-based routing strategy
- **FormsModule**: Template-driven forms
- **Testing**: Karma + Jasmine
- **Build System**: Angular Build (esbuild-based)

## 📦 Getting Started

### Prerequisites

- Node.js (LTS version recommended)
- npm or yarn package manager

### Installation

```bash
npm install
```

## 💻 Development

### Start All Applications

```bash
npm start
```

### Start Individual Applications

```bash
# Start app-one (Angular Element - default port: 4200)
npm run start:app-one

# Start app-two (default port: 4200)
npm run start:app-two

# Start hmcl-employees (SCSS-based app - default port: 4200)
npm run start:hmcl-employees
```

Once the server is running, open your browser and navigate to `http://localhost:4200/` (or the assigned port if 4200 is in use). The application will automatically reload whenever you modify any of the source files.

### Testing the Employee Management System

After starting app-one, you can:

1. **View Employees**: Navigate to the employee list (default route)
2. **Add New Employee**: Click "Add New Employee" button
3. **View Employee Details**: Click "View" on any employee row
4. **Edit Employee**: Click "Edit" on any employee row
5. **Delete Employee**: Click "Delete" on any employee row (requires confirmation)
6. **Check Widget Info**: Click "Widget Info" in the navbar to see all props

### Testing Widget Props

The root `index.html` includes a demo page with buttons to test the widget props system:

1. Open `http://localhost:PORT/` in your browser (where PORT is the assigned port)
2. Use the buttons to update widget configuration, href, and id
3. Observe changes in the navbar (widget ID and theme display)
4. Navigate to Widget Info page to see all prop values
5. Test different href values:
   - Empty string → navigates to `/employees`
   - Internal route (e.g., `/widget-info`) → navigates within the app
   - External URL (e.g., `https://angular.dev`) → opens in new tab

## 🔨 Building

### Build All Applications

```bash
npm run build
```

### Build Individual Applications

```bash
# Build app-one for production (base href: /app.administrator/)
npm run build:app-one

# Build app-one for development (base href: /)
npm run build:app-one:dev

# Build app-one for UAT (base href: https://globalbusiness-uat.hmcl.biz/app.administrator/)
npm run build:app-one:uat

# Build app-two for production
npm run build:app-two

# Build hmcl-employees for production (base href: /hmcl-employees/)
npm run build:hmcl-employees

# Build hmcl-employees for development (base href: /)
npm run build:hmcl-employees:dev

# Build hmcl-employees for UAT (base href: https://globalbusiness-uat.hmcl.biz/hmcl-employees/)
npm run build:hmcl-employees:uat
```

Build artifacts will be stored in the `dist/` directory.

### Build Configurations

The applications support multiple build configurations with different base href settings:

#### App One (Angular Element)
| Configuration | Command | Base Href | Use Case |
|--------------|---------|-----------|----------|
| Development | `npm run build:app-one:dev` | `/` | Local testing |
| Production | `npm run build:app-one` | `/app.administrator/` | Production deployment |
| UAT | `npm run build:app-one:uat` | `https://globalbusiness-uat.hmcl.biz/app.administrator/` | UAT environment |

#### HMCL Employees (Standard Angular App)
| Configuration | Command | Base Href | Use Case |
|--------------|---------|-----------|----------|
| Development | `npm run build:hmcl-employees:dev` | `/` | Local testing |
| Production | `npm run build:hmcl-employees` | `/hmcl-employees/` | Production deployment |
| UAT | `npm run build:hmcl-employees:uat` | `https://globalbusiness-uat.hmcl.biz/hmcl-employees/` | UAT environment |

**📖 For detailed deployment instructions and base href configuration, see [BUILD_CONFIGURATIONS.md](./BUILD_CONFIGURATIONS.md)**

## 🧪 Testing

### Run Unit Tests

```bash
npm test
```

This executes unit tests using [Karma](https://karma-runner.github.io) test runner with Jasmine framework.

### Test Coverage

Test coverage reports are generated automatically when running tests.

## 📝 Code Generation

Angular CLI includes powerful code scaffolding tools. Generate components, services, and more:

```bash
# Generate a component in app-one
ng generate component component-name --project=app-one

# Generate a service in app-two
ng generate service service-name --project=app-two

# Generate a directive
ng generate directive directive-name --project=app-one
```

For a complete list of available schematics:

```bash
ng generate --help
```

## ⚙️ Configuration

### TypeScript Configuration

The workspace uses strict TypeScript settings:
- Strict mode enabled
- No implicit overrides
- No implicit returns
- Strict template checking

### Code Formatting

Prettier is configured with the following rules:
- Print width: 100 characters
- Single quotes
- Angular parser for HTML files

## 📁 Workspace Features

- **Shared Dependencies**: All applications share the same `node_modules`
- **Centralized Configuration**: Common build and test configurations
- **Independent Deployments**: Each app can be built and deployed separately
- **Type Safety**: Strict TypeScript configuration across all projects
- **Testing Setup**: Pre-configured Karma + Jasmine for unit tests
- **Web Components**: Angular Elements for embedding Angular apps anywhere
- **Reactive State**: Angular Signals for efficient state management
- **Hash Routing**: Web component-compatible routing strategy
- **Props System**: External configuration via HTML attributes

## 🏛️ Architecture Highlights

### App One Architecture

#### State Management
- **Signals**: Used for reactive state in services (`EmployeeService`, `WidgetPropsService`)
- **Computed Signals**: Derived state in components (e.g., `featuresList()`, `configJson()`)
- **Immutable Updates**: All state changes create new references for change detection

#### Routing Strategy
- **Hash Location Strategy**: Enables routing within web components without server configuration
- **Route Configuration**:
  ```typescript
  {
    path: '',
    redirectTo: '/employees',
    pathMatch: 'full'
  },
  { path: 'employees', component: EmployeeListComponent },
  { path: 'employees/:id', component: EmployeeViewComponent },
  { path: 'employees/:id/edit', component: EmployeeEditComponent },
  { path: 'add-employee', component: EmployeeAddComponent },
  { path: 'widget-info', component: WidgetInfoComponent }
  ```

#### Web Component Integration
- **Custom Element**: `<my-angular-widget>` registered via `createCustomElement`
- **Input Props**: Accepted via `@Input()` decorators with change detection
- **Lifecycle Hooks**: `OnInit` and `OnChanges` for initialization and prop updates
- **Smart Navigation**: Automatically handles different href types (empty, internal, external)

#### Component Communication
- **Service Injection**: Shared services provide data to all components
- **Router Navigation**: Programmatic navigation using Angular Router
- **Signal Effects**: Automatic UI updates when signal values change

## 🔧 Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start the default development server |
| `npm run start:app-one` | Start app-one development server (Angular Element) |
| `npm run start:app-two` | Start app-two development server |
| `npm run start:hmcl-employees` | Start hmcl-employees development server (SCSS) |
| `npm run build` | Build all applications for production |
| `npm run build:app-one` | Build app-one for production (base href: /app.administrator/) |
| `npm run build:app-one:dev` | Build app-one for development (base href: /) |
| `npm run build:app-one:uat` | Build app-one for UAT environment (full URL base href) |
| `npm run build:app-two` | Build app-two for production |
| `npm run build:hmcl-employees` | Build hmcl-employees for production (base href: /hmcl-employees/) |
| `npm run build:hmcl-employees:dev` | Build hmcl-employees for development (base href: /) |
| `npm run build:hmcl-employees:uat` | Build hmcl-employees for UAT (full URL base href) |
| `npm run watch` | Build in watch mode for development |
| `npm test` | Run unit tests |

## 🎯 Key Implementation Details

### TypeScript Strict Mode
- Enabled strict type checking across the workspace
- Index signature properties require bracket notation (e.g., `config()['dynamicProp']`)
- All function parameters and return types explicitly typed

### Angular Signals Usage
```typescript
// Service example
export class EmployeeService {
  private employeesSignal = signal<Employee[]>([...mockEmployees]);
  
  employees = this.employeesSignal.asReadonly();
  
  updateEmployee(id: number, employee: Employee): void {
    const updated = this.employeesSignal().map(emp => 
      emp.id === id ? employee : emp
    );
    this.employeesSignal.set(updated);
  }
}
```

### Web Component Lifecycle
```typescript
export class AppComponent implements OnInit, OnChanges {
  @Input() config?: string;
  @Input() href?: string;
  @Input() id?: string;

  ngOnChanges(changes: SimpleChanges): void {
    // Update props service when inputs change
    if (changes['config']) {
      const configObj = JSON.parse(this.config || '{}');
      this.widgetPropsService.setConfig(configObj);
    }
  }

  ngOnInit(): void {
    // Handle initial navigation
    if (!window.location.hash || window.location.hash === '#/') {
      this.router.navigate(['/employees']);
    }
  }
}
```

## 🐛 Troubleshooting

### Common Issues

**Issue**: Blank page on initial load
- **Cause**: Hash routing not initialized
- **Solution**: App automatically navigates to `/employees` when hash is empty

**Issue**: TypeScript error - "Property comes from index signature"
- **Cause**: Strict mode requires bracket notation for dynamic properties
- **Solution**: Use `config()['propertyName']` instead of `config().propertyName`

**Issue**: Port 4200 already in use
- **Cause**: Another application is using the default port
- **Solution**: Angular CLI will prompt to use a different port automatically

**Issue**: Props not updating
- **Cause**: JSON string format incorrect or change detection not triggered
- **Solution**: Ensure config is valid JSON string and use `ngOnChanges` lifecycle hook

## 📚 Additional Resources

- [Angular Documentation](https://angular.dev)
- [Angular Elements Guide](https://angular.dev/guide/elements)
- [Angular Signals Documentation](https://angular.dev/guide/signals)
- [Angular Router](https://angular.dev/guide/routing)
- [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 📄 License

Private project - not for public distribution.

---

**Last Updated**: October 17, 2025  
**Angular Version**: 20.3.0  
**Maintained By**: Development Team
