# HMCL Employees Application

A modern Angular application for employee management with SCSS styling support.

## 📋 Overview

This is a standalone Angular application built with the latest Angular 20.3.0 features, including:
- ✅ Standalone components architecture
- ✅ SCSS for advanced styling
- ✅ Angular Router for navigation
- ✅ TypeScript strict mode
- ✅ Build configurations for multiple environments

## 🏗️ Project Structure

```
hmcl-employees/
├── src/
│   ├── app/
│   │   ├── app.config.ts      # Application configuration
│   │   ├── app.routes.ts      # Route definitions
│   │   ├── app.ts             # Root component TypeScript
│   │   ├── app.html           # Root component template
│   │   ├── app.scss           # Root component styles (SCSS)
│   │   └── app.spec.ts        # Root component tests
│   ├── index.html             # Main HTML file
│   ├── main.ts                # Application bootstrap
│   └── styles.scss            # Global SCSS styles
├── public/                    # Static assets (favicon, etc.)
├── tsconfig.app.json          # TypeScript configuration
└── tsconfig.spec.json         # Test TypeScript configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (LTS version)
- npm or yarn
- Angular CLI 20.3.5+

### Installation

From the root of the monorepo:

```bash
npm install
```

### Development Server

```bash
npm run start:hmcl-employees
```

Navigate to `http://localhost:4200/`. The application will automatically reload when you modify source files.

## 🎨 SCSS Features

This application uses SCSS (Sass) for styling, which provides:

### Variables
```scss
// Define in styles.scss or component .scss files
$primary-color: #667eea;
$secondary-color: #764ba2;
$font-stack: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

### Nesting
```scss
.navbar {
  background: $primary-color;
  
  .nav-link {
    color: white;
    
    &:hover {
      opacity: 0.8;
    }
  }
}
```

### Mixins
```scss
@mixin flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

.container {
  @include flex-center;
}
```

### Partials & Imports
```scss
// Create _variables.scss, _mixins.scss, etc.
@import './variables';
@import './mixins';
```

## 🔨 Building

### Development Build

```bash
npm run build:hmcl-employees:dev
```

- Base Href: `/`
- Optimization: Disabled
- Source Maps: Enabled
- Output: `dist/hmcl-employees/browser/`

### Production Build

```bash
npm run build:hmcl-employees
```

- Base Href: `/hmcl-employees/`
- Optimization: Enabled
- Output Hashing: Enabled
- Output: `dist/hmcl-employees/browser/`

### UAT Build

```bash
npm run build:hmcl-employees:uat
```

- Base Href: `https://globalbusiness-uat.hmcl.biz/hmcl-employees/`
- Optimization: Enabled
- Output Hashing: Enabled
- Output: `dist/hmcl-employees/browser/`

## 📦 Deployment

### Production Deployment

1. Build the application:
   ```bash
   npm run build:hmcl-employees
   ```

2. Deploy the `dist/hmcl-employees/browser/` folder to:
   ```
   /var/www/html/hmcl-employees/
   ```

3. Access at:
   ```
   https://your-domain.com/hmcl-employees/
   ```

### UAT Deployment

1. Build for UAT:
   ```bash
   npm run build:hmcl-employees:uat
   ```

2. Deploy to:
   ```
   https://globalbusiness-uat.hmcl.biz/hmcl-employees/
   ```

## 🧪 Testing

### Run Unit Tests

```bash
npm test hmcl-employees
```

### Run Tests with Coverage

```bash
ng test hmcl-employees --code-coverage
```

## 📝 Code Generation

### Generate a Component

```bash
ng generate component components/employee-list --project=hmcl-employees
```

This will create:
- `employee-list.component.ts`
- `employee-list.component.html`
- `employee-list.component.scss` (SCSS file)
- `employee-list.component.spec.ts`

### Generate a Service

```bash
ng generate service services/employee --project=hmcl-employees
```

### Generate Other Schematics

```bash
# Directive
ng generate directive directives/highlight --project=hmcl-employees

# Pipe
ng generate pipe pipes/format-date --project=hmcl-employees

# Guard
ng generate guard guards/auth --project=hmcl-employees

# Interceptor
ng generate interceptor interceptors/http-error --project=hmcl-employees
```

## ⚙️ Configuration

### Angular Configuration

Located in `angular.json` at the root of the monorepo under `projects.hmcl-employees`.

### TypeScript Configuration

- `tsconfig.app.json` - Application TypeScript settings
- `tsconfig.spec.json` - Test TypeScript settings

### SCSS Configuration

Global styles in `src/styles.scss`. Component styles use `.scss` extension automatically.

## 🎯 Development Guidelines

### Component Structure

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [],
  templateUrl: './example.component.html',
  styleUrl: './example.component.scss'  // Note: SCSS file
})
export class ExampleComponent {
  // Component logic
}
```

### SCSS Best Practices

1. **Use Variables**: Define colors, fonts, and spacing in variables
2. **Organize with Partials**: Split styles into multiple files
3. **Use Nesting Wisely**: Don't nest more than 3 levels deep
4. **Use Mixins for Reusability**: Create mixins for common patterns
5. **Follow BEM Naming**: Block Element Modifier for class names

### Routing

Routes are defined in `src/app/app.routes.ts`:

```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  // Add more routes here
];
```

## 🔧 Troubleshooting

### Issue: SCSS not compiling

**Solution**: Ensure `inlineStyleLanguage: "scss"` is set in `angular.json`

### Issue: Styles not loading

**Solution**: Check that component uses `styleUrl` (singular) not `styleUrls`

### Issue: Base href issues after deployment

**Solution**: Use the correct build command for your environment (dev/production/uat)

## 📚 Resources

- [Angular Documentation](https://angular.dev)
- [SCSS Documentation](https://sass-lang.com/documentation/)
- [Angular Router](https://angular.dev/guide/routing)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 📄 License

Private project - HMCL Internal Use Only

---

**Created**: October 22, 2025  
**Angular Version**: 20.3.0  
**Style Preprocessor**: SCSS (Sass)
