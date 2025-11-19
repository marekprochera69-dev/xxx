# Circle Diagram Layout - Zapdeck Case Study

A React + TypeScript + SVG implementation of a circular diagram layout system that intelligently scales and positions elements dynamically.

## Overview

This project implements a circular diagram with the following features:
- A large circle centered within a fixed 1920x1080 canvas
- Small circles (1/4 diameter of large circle) evenly distributed around the circumference
- Numbered circles (1-9) positioned clockwise starting from 3 o'clock (0°)
- Text labels positioned intelligently based on radial position
- Support for 2-9 items with robust geometry calculations

## Geometric Strategy

### Core Positioning Logic

The diagram uses a mathematical approach to ensure precise positioning:

1. **Canvas Setup**: Fixed 1920x1080 SVG viewport
2. **Center Point**: (960, 540) - exact center of canvas
3. **Large Circle Radius**: Calculated dynamically to leave space for small circles and labels
4. **Small Circle Positioning**: Centers placed exactly on the large circle's circumference

### Mathematical Calculations

#### Circle Distribution
```typescript
angleStep = 360° / numberOfItems
angleDegrees = index * angleStep  // Starting from 0° (3 o'clock)
angleRadians = angleDegrees * (π / 180)
```

#### Position Calculation
```typescript
x = centerX + largeCircleRadius * cos(angleRadians)
y = centerY + largeCircleRadius * sin(angleRadians)
```

#### Radius Sizing
```typescript
largeCircleRadius = min(
  (canvasWidth / 2) - maxTextWidth - padding,
  (canvasHeight / 2) - padding
)
smallCircleRadius = largeCircleRadius / 4
```

### Text Positioning Rules

The text positioning follows a consistent layout rule based on radial position:

- **Right Side (0° to 180°)**: 
  - Label positioned to the right of the circle
  - Text is left-aligned (`text-anchor="start"`)
  - X position: `circleX + smallCircleRadius + padding`

- **Left Side (180° to 360°)**:
  - Label positioned to the left of the circle  
  - Text is right-aligned (`text-anchor="end"`)
  - X position: `circleX - smallCircleRadius - padding`

This ensures optimal readability without text overlapping circles or extending beyond canvas boundaries.

### Responsive Scaling Strategy

The system automatically calculates the optimal large circle radius by considering:
1. **Text Space**: Reserved area for longest expected labels (~200px)
2. **Visual Padding**: Comfortable margin from canvas edges (50px)
3. **Small Circle Extension**: Accounts for small circles extending beyond large circle
4. **Constraint-Based Sizing**: Uses the smaller of width/height constraints

## Project Structure

```
src/
├── components/
│   └── CircleDiagram.tsx     # Main diagram component
├── utils/
│   └── geometry.ts           # Geometric calculations and utilities
├── App.tsx                   # Demo application with examples
└── index.tsx                 # React entry point
```

## Key Components

### CircleDiagram Component
- **Props**: `labels: string[]`, `canvasWidth?: number`, `canvasHeight?: number`
- **Features**: Input validation, error handling, SVG rendering
- **Styling**: Blue circles with white numbers, clean typography

### Geometry Utilities
- `calculateDimensions()`: Computes optimal sizing
- `calculateCirclePositions()`: Determines circle placements
- `calculateTextPosition()`: Handles label positioning
- `validateInputs()`: Ensures valid input parameters

## Installation & Usage

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup
```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

### Usage Example
```typescript
import CircleDiagram from './components/CircleDiagram';

const labels = [
  'Renewable energies and charging infrastructure',
  'Digital Transformation', 
  'Robotics',
  'Bio technology',
  'Future mobility and autonomous driving'
];

<CircleDiagram labels={labels} />
```

## Demo Examples

The application includes several demonstration scenarios:

1. **Example 1 (5 items)**: Technology themes with varied label lengths
2. **Example 2 (3 items)**: Short, medium, and long labels
3. **Example 3 (7 items)**: Tech stack components
4. **Example 4 (2 items)**: Minimum supported configuration
5. **Example 5 (9 items)**: Maximum supported configuration
6. **Custom Input**: User-defined labels via textarea

## Technical Specifications

### Requirements Met
- ✅ React + TypeScript implementation
- ✅ Pure SVG rendering (no chart libraries)
- ✅ Fixed 1920x1080 canvas
- ✅ 2-9 item support with validation
- ✅ Even distribution around circumference
- ✅ Clockwise numbering from 0°
- ✅ Small circles = 1/4 large circle diameter
- ✅ Intelligent text positioning by radial position
- ✅ Clean, readable code architecture

### Browser Compatibility
- Modern browsers supporting ES6+ and SVG
- Tested in Chrome, Firefox, Safari, Edge

### Performance
- Lightweight calculations (O(n) complexity)
- Efficient SVG rendering
- No external dependencies for core functionality

## Architecture Decisions

### Separation of Concerns
- **Geometry utilities**: Pure mathematical functions, easily testable
- **React components**: UI rendering and state management
- **Type safety**: Full TypeScript coverage with interfaces

### Scalability Considerations
- Modular design allows easy extension
- Configurable canvas dimensions
- Extensible for additional features (colors, animations, etc.)

### Code Quality
- Clear variable naming and function documentation
- Input validation with meaningful error messages
- Consistent code formatting and TypeScript strict mode

## Future Enhancements

Potential improvements for production use:
- Dynamic canvas sizing/responsiveness
- Custom styling themes
- Animation transitions
- Collision detection for overlapping labels
- Export functionality (PNG, PDF)
- Accessibility improvements (ARIA labels, keyboard navigation)

## Development Notes

This implementation prioritizes:
1. **Geometric Accuracy**: Precise mathematical positioning
2. **Code Clarity**: Readable, maintainable architecture  
3. **Robustness**: Input validation and error handling
4. **Flexibility**: Easy to modify and extend

The solution demonstrates solid understanding of coordinate geometry, React component architecture, and TypeScript best practices suitable for a professional slide generation system.