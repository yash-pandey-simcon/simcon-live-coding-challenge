# SIMCON Marketing Site - Design Specifications

## Overview
This document provides design specifications for the SIMCON marketing website. Use these specifications when implementing fixes and features to maintain visual consistency.

---

## Color Palette

### Primary Colors
- **Primary Blue:** `#2563eb` - Used for CTAs, links, accents
- **Primary Blue Hover:** `#1d4ed8` - Button hover states

### Neutral Colors
- **Text Primary:** `#1e293b` - Headings, body text
- **Text Secondary:** `#64748b` - Subtext, captions
- **Background:** `#ffffff` - Main background
- **Background Alt:** `#f8fafc` - Alternate sections
- **Border:** `#e2e8f0` - Dividers, input borders

### Gradient
- **Hero Gradient:** `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`

### Semantic Colors
- **Success:** `#22c55e` - Success messages
- **Success Background:** `#f0fdf4` - Success backgrounds
- **Error:** `#dc2626` - Error messages
- **Error Background:** `#fef2f2` - Error backgrounds

---

## Typography

### Font Family
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
```

### Font Sizes & Line Heights

**Headings:**
- H1: `3rem` (48px) / line-height `1.2` (Desktop), `2rem` (32px) (Mobile)
- H2: `2.5rem` (40px) / line-height `1.2`
- H3: `1.5rem` (24px) / line-height `1.3`
- H4: `1.25rem` (20px) / line-height `1.4`

**Body Text:**
- Large: `1.25rem` (20px) / line-height `1.6`
- Normal: `1rem` (16px) / line-height `1.6`
- Small: `0.875rem` (14px) / line-height `1.5`

**Font Weights:**
- Regular: `400`
- Medium: `500`
- Semi-Bold: `600`
- Bold: `700`

---

## Spacing

### Container
- Max width: `1200px`
- Horizontal padding: `2rem` (32px) on desktop, `1rem` (16px) on mobile

### Section Padding
- **Desktop:** `80px` vertical
- **Mobile:** `40px` vertical

### Component Spacing
- **Large gap:** `3rem` (48px)
- **Medium gap:** `2rem` (32px)
- **Small gap:** `1.5rem` (24px)
- **Tiny gap:** `0.75rem` (12px)

### Grid Gaps
- **Desktop:** `2rem` (32px)
- **Mobile:** `1.5rem` (24px)

---

## Breakpoints

```css
/* Mobile first approach */
@media (min-width: 640px) { /* Tablet */ }
@media (min-width: 768px) { /* Tablet landscape */ }
@media (min-width: 1024px) { /* Desktop */ }
@media (min-width: 1280px) { /* Large desktop */ }
```

### Common Breakpoints
- **Mobile:** `< 640px`
- **Tablet:** `640px - 1024px`
- **Desktop:** `> 1024px`

---

## Components

### Buttons

**Primary Button:**
```css
background: #2563eb;
color: white;
border: none;
padding: 1rem 2rem;
font-size: 1rem;
font-weight: 600;
border-radius: 0.5rem;
cursor: pointer;
transition: background 0.2s, transform 0.2s;
```
```css
/* Hover */
background: #1d4ed8;
transform: translateY(-2px);
```

**Secondary Button:**
```css
background: transparent;
color: white;
border: 2px solid white;
padding: 1rem 2rem;
font-size: 1rem;
font-weight: 600;
border-radius: 0.5rem;
cursor: pointer;
transition: background 0.2s, color 0.2s;
```
```css
/* Hover */
background: white;
color: #667eea;
```

### Form Inputs

**Text Input / Textarea:**
```css
padding: 0.75rem 1rem;
border: 1px solid #e2e8f0;
border-radius: 0.5rem;
font-size: 1rem;
transition: border-color 0.2s, box-shadow 0.2s;
```
```css
/* Focus */
border-color: #2563eb;
box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
outline: none;
```

**Labels:**
```css
font-weight: 600;
color: #1e293b;
font-size: 0.875rem;
text-transform: uppercase;
letter-spacing: 0.05em;
```

### Cards

**Standard Card:**
```css
background: white;
border-radius: 1rem;
padding: 2rem;
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
transition: transform 0.2s, box-shadow 0.2s;
```
```css
/* Hover */
transform: translateY(-4px);
box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
```

---

## Image Specifications

### Hero Image
- **Dimensions:** 1920 x 1080px (16:9 aspect ratio)
- **Location:** `/images/hero-image.jpg`
- **Alt text:** "SIMCON Dashboard"

### Feature Images
- **Dimensions:** 800 x 600px (4:3 aspect ratio)
- **Locations:**
  - `/images/feature-1.jpg`
  - `/images/feature-2.jpg`
  - `/images/feature-3.jpg`
- **Alt text:** Descriptive of feature

### Important: CLS Prevention
All images MUST include explicit dimensions to prevent Cumulative Layout Shift:
```html
<img src="/images/hero-image.jpg" width="1920" height="1080" alt="..." />
```

Or use CSS:
```css
.image {
  width: 100%;
  aspect-ratio: 16 / 9;
}
```

---

## Animations & Transitions

### Standard Transitions
```css
transition: all 0.2s ease-in-out;
```

### Hover Effects
- Buttons: `translateY(-2px)` + shadow increase
- Cards: `translateY(-4px)` + shadow increase
- Links: color change

### Duration
- **Fast:** `0.15s` - Color changes
- **Normal:** `0.2s` - Most transitions
- **Slow:** `0.3s` - Complex animations

---

## Shadows

### Box Shadows
```css
/* Light */
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

/* Medium */
box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

/* Heavy */
box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);

/* Hero Image */
box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
```

---

## Border Radius

- **Small:** `0.5rem` (8px) - Buttons, inputs
- **Medium:** `1rem` (16px) - Cards, containers
- **Large:** `1.5rem` (24px) - Hero images

---

## Layout Patterns

### Grid Layouts

**Features / Pricing / Testimonials:**
```css
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### Hero Layout
```css
.container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
}

@media (min-width: 1024px) {
  .container {
    grid-template-columns: 1fr 1fr;
  }
}
```

---

## Accessibility Requirements

### Color Contrast
- Text on white background: minimum 4.5:1 ratio
- Text on colored background: minimum 4.5:1 ratio
- Large text (18px+): minimum 3:1 ratio

### Focus States
All interactive elements must have visible focus states:
```css
:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
}
```

### Form Labels
- All inputs must have associated labels
- Use `htmlFor` and `id` to connect them
- Include ARIA attributes where appropriate

---

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

### CSS Features Used
- CSS Grid
- Flexbox
- CSS Modules
- aspect-ratio (with fallback)
- Custom properties (CSS variables)

---

## Performance Considerations

### Images
- Use appropriate image sizes
- Always include width/height to prevent CLS
- Consider lazy loading for below-the-fold images

### CSS
- CSS Modules for scoping
- Minimize use of global styles
- Use CSS transforms for animations (better performance)

### JavaScript
- Minimize re-renders (React.memo, useMemo, useCallback)
- Keep state as local as possible
- Avoid expensive operations in render

---

## Notes for Implementation

1. **Consistency:** Follow these specs closely for a cohesive design
2. **Responsive:** Mobile-first approach, test all breakpoints
3. **Performance:** Optimize images, minimize re-renders
4. **Accessibility:** Test with keyboard navigation and screen readers
5. **Code Quality:** Use semantic HTML, meaningful class names, comments for complex logic
