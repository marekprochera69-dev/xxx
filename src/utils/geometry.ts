/**
 * Geometric utility functions for circle diagram layout
 */

export interface Point {
  x: number;
  y: number;
}

export interface CircleItem {
  id: number;
  label: string;
  position: Point;
  angle: number;
  isRightSide: boolean;
}

export interface DiagramDimensions {
  canvasWidth: number;
  canvasHeight: number;
  centerX: number;
  centerY: number;
  largeCircleRadius: number;
  smallCircleRadius: number;
}

/**
 * Calculate diagram dimensions based on canvas size and number of items
 */
export function calculateDimensions(
  canvasWidth: number = 1920,
  canvasHeight: number = 1080,
  itemCount: number
): DiagramDimensions {
  const centerX = canvasWidth / 2;
  const centerY = canvasHeight / 2;
  
  // Calculate large circle radius to leave space for small circles and labels
  // We need to account for:
  // - Small circle radius (will extend beyond large circle)
  // - Text label space (estimated)
  // - Padding for visual comfort
  
  const maxTextWidth = 200; // Estimated maximum text width
  const padding = 50; // Visual padding
  
  const maxRadiusX = (canvasWidth / 2) - maxTextWidth - padding;
  const maxRadiusY = (canvasHeight / 2) - padding;
  
  // Use the smaller constraint to ensure everything fits
  const largeCircleRadius = Math.min(maxRadiusX, maxRadiusY);
  
  // Small circle diameter is 1/4 of large circle diameter
  const smallCircleRadius = largeCircleRadius / 4;
  
  return {
    canvasWidth,
    canvasHeight,
    centerX,
    centerY,
    largeCircleRadius,
    smallCircleRadius
  };
}

/**
 * Convert degrees to radians
 */
export function degreesToRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/**
 * Calculate positions for small circles around the large circle
 */
export function calculateCirclePositions(
  dimensions: DiagramDimensions,
  labels: string[]
): CircleItem[] {
  const { centerX, centerY, largeCircleRadius } = dimensions;
  const itemCount = labels.length;
  
  // Calculate angle step for even distribution
  const angleStep = 360 / itemCount;
  
  return labels.map((label, index) => {
    // Start at 0° (3 o'clock) and go clockwise
    const angleDegrees = index * angleStep;
    const angleRadians = degreesToRadians(angleDegrees);
    
    // Calculate position on the circumference of the large circle
    const x = centerX + largeCircleRadius * Math.cos(angleRadians);
    const y = centerY + largeCircleRadius * Math.sin(angleRadians);
    
    // Determine if this is on the right side (0° to 180°) or left side (180° to 360°)
    const normalizedAngle = ((angleDegrees % 360) + 360) % 360;
    const isRightSide = normalizedAngle >= 0 && normalizedAngle <= 180;
    
    return {
      id: index + 1,
      label,
      position: { x, y },
      angle: angleDegrees,
      isRightSide
    };
  });
}

/**
 * Calculate text label position based on circle position and side
 */
export function calculateTextPosition(
  circleItem: CircleItem,
  smallCircleRadius: number,
  textPadding: number = 10
): Point {
  const { position, isRightSide } = circleItem;
  
  if (isRightSide) {
    // Right side: position text to the right of the circle
    return {
      x: position.x + smallCircleRadius + textPadding,
      y: position.y
    };
  } else {
    // Left side: position text to the left of the circle
    return {
      x: position.x - smallCircleRadius - textPadding,
      y: position.y
    };
  }
}

/**
 * Get text anchor based on side (for SVG text alignment)
 */
export function getTextAnchor(isRightSide: boolean): 'start' | 'end' {
  return isRightSide ? 'start' : 'end';
}

/**
 * Validate input parameters
 */
export function validateInputs(labels: string[]): void {
  if (labels.length < 2 || labels.length > 9) {
    throw new Error('Number of items must be between 2 and 9');
  }
  
  if (labels.some(label => typeof label !== 'string' || label.trim() === '')) {
    throw new Error('All labels must be non-empty strings');
  }
}