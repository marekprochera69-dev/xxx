import React from 'react';
import {
  calculateDimensions,
  calculateCirclePositions,
  calculateTextPosition,
  getTextAnchor,
  validateInputs,
  CircleItem,
  DiagramDimensions
} from '../utils/geometry';

interface CircleDiagramProps {
  labels: string[];
  canvasWidth?: number;
  canvasHeight?: number;
}

const CircleDiagram: React.FC<CircleDiagramProps> = ({
  labels,
  canvasWidth = 1920,
  canvasHeight = 1080
}) => {
  // Validate inputs
  try {
    validateInputs(labels);
  } catch (error) {
    return (
      <div style={{ color: 'red', padding: '20px' }}>
        Error: {error instanceof Error ? error.message : 'Invalid input'}
      </div>
    );
  }

  // Calculate dimensions and positions
  const dimensions: DiagramDimensions = calculateDimensions(canvasWidth, canvasHeight, labels.length);
  const circleItems: CircleItem[] = calculateCirclePositions(dimensions, labels);

  const {
    canvasWidth: width,
    canvasHeight: height,
    centerX,
    centerY,
    largeCircleRadius,
    smallCircleRadius
  } = dimensions;

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ border: '1px solid #ddd', backgroundColor: 'white' }}
      >
        {/* Large circle */}
        <circle
          cx={centerX}
          cy={centerY}
          r={largeCircleRadius}
          fill="none"
          stroke="#333"
          strokeWidth="2"
        />

        {/* Small circles and labels */}
        {circleItems.map((item) => {
          const textPosition = calculateTextPosition(item, smallCircleRadius);
          const textAnchor = getTextAnchor(item.isRightSide);

          return (
            <g key={item.id}>
              {/* Small circle */}
              <circle
                cx={item.position.x}
                cy={item.position.y}
                r={smallCircleRadius}
                fill="#007bff"
                stroke="#0056b3"
                strokeWidth="2"
              />

              {/* Circle number */}
              <text
                x={item.position.x}
                y={item.position.y}
                textAnchor="middle"
                dominantBaseline="central"
                fill="white"
                fontSize="24"
                fontWeight="bold"
                fontFamily="Arial, sans-serif"
              >
                {item.id}
              </text>

              {/* Label text */}
              <text
                x={textPosition.x}
                y={textPosition.y}
                textAnchor={textAnchor}
                dominantBaseline="central"
                fill="#333"
                fontSize="16"
                fontFamily="Arial, sans-serif"
              >
                {item.label}
              </text>
            </g>
          );
        })}

        {/* Debug info (optional - can be removed) */}
        <text
          x="20"
          y="30"
          fill="#666"
          fontSize="12"
          fontFamily="Arial, sans-serif"
        >
          Items: {labels.length} | Large Circle Radius: {Math.round(largeCircleRadius)}px | Small Circle Radius: {Math.round(smallCircleRadius)}px
        </text>
      </svg>
    </div>
  );
};

export default CircleDiagram;