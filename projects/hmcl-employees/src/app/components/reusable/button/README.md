# Reusable Button Component

A highly customizable button component that can be used throughout the application.

## Import

```typescript
import { ButtonComponent } from './components/reusable/button/button.component';

@Component({
  // ...
  imports: [ButtonComponent]
})
```

## Basic Usage

```html
<app-button 
  text="Save"
  [backgroundColor]="'#000'"
  [textColor]="'#fff'"
  (buttonClick)="onSave()"
></app-button>
```

## Input Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `text` | string | 'Button' | The text displayed on the button |
| `backgroundColor` | string | '#000' | Background color of the button (skewed background) |
| `textColor` | string | '#fff' | Text color of the button |
| `type` | 'button' \| 'submit' \| 'reset' | 'button' | HTML button type |
| `disabled` | boolean | false | Whether the button is disabled |
| `icon` | string | '' | Remix icon class (e.g., 'ri-save-line') |
| `iconPosition` | 'left' \| 'right' | 'left' | Position of the icon relative to text |
| `fullWidth` | boolean | false | Whether button should take full width |

## Output Events

| Event | Payload | Description |
|-------|---------|-------------|
| `buttonClick` | Event | Emitted when button is clicked |

## Examples

### Save Button (Black)
```html
<app-button 
  text="Save"
  [backgroundColor]="'#000'"
  [textColor]="'#fff'"
  icon="ri-save-line"
  (buttonClick)="onSave()"
></app-button>
```

### Cancel Button (Red)
```html
<app-button 
  text="Cancel"
  [backgroundColor]="'#e63946'"
  [textColor]="'#fff'"
  (buttonClick)="onCancel()"
></app-button>
```

### Update Button with Icon
```html
<app-button 
  text="Update"
  [backgroundColor]="'#6c757d'"
  [textColor]="'#fff'"
  icon="ri-save-line"
  iconPosition="left"
  (buttonClick)="onUpdate()"
></app-button>
```

### Generate Password Button
```html
<app-button 
  text="Generate"
  [backgroundColor]="'#6c757d'"
  [textColor]="'#fff'"
  icon="ri-refresh-line"
  (buttonClick)="onGenerate()"
></app-button>
```

### Disabled Button
```html
<app-button 
  text="Save"
  [backgroundColor]="'#000'"
  [textColor]="'#fff'"
  [disabled]="true"
  (buttonClick)="onSave()"
></app-button>
```

### Full Width Button (Mobile)
```html
<app-button 
  text="Submit"
  [backgroundColor]="'#000'"
  [textColor]="'#fff'"
  [fullWidth]="true"
  (buttonClick)="onSubmit()"
></app-button>
```

### Download Button with Right Icon
```html
<app-button 
  text="Samplesheet"
  [backgroundColor]="'#6c757d'"
  [textColor]="'#fff'"
  icon="ri-download-2-line"
  iconPosition="left"
  (buttonClick)="onDownload()"
></app-button>
```

## Usage in Modals

### Modal Footer Buttons
```html
<div class="modal-footer">
  <app-button 
    text="Cancel"
    [backgroundColor]="'transparent'"
    [textColor]="'#e63946'"
    (buttonClick)="onClose()"
  ></app-button>
  
  <app-button 
    text="Save"
    [backgroundColor]="'#000'"
    [textColor]="'#fff'"
    type="submit"
    (buttonClick)="onSave()"
  ></app-button>
</div>
```

## Features

- ✅ Customizable background and text colors via props
- ✅ Skewed background effect (matching existing design)
- ✅ Remix icon support with left/right positioning
- ✅ Hover and active state animations
- ✅ Disabled state with visual feedback
- ✅ Full width option for responsive layouts
- ✅ Click event emission
- ✅ Button type support (button, submit, reset)
- ✅ Responsive design
- ✅ Accessibility compliant

## Styling

The button inherits the core CSS structure from your existing buttons:
- Skewed background using `::before` pseudo-element
- Smooth transitions and hover effects
- Consistent padding and font sizing
- Mobile-responsive adjustments

The component uses CSS custom properties (`--bg-color`, `--text-color`) to allow parent components to pass colors dynamically.
