/**
 * Utility functions for working with colors
 */

export interface ColorInfo {
  name: string;
  hex: string;
  rgb: string;
  class: string;
}

export const PLANET_COLORS: ColorInfo[] = [
  { name: 'Red', hex: '#f44336', rgb: 'rgb(244, 67, 54)', class: 'color-red' },
  { name: 'Blue', hex: '#2196f3', rgb: 'rgb(33, 150, 243)', class: 'color-blue' },
  { name: 'Green', hex: '#4caf50', rgb: 'rgb(76, 175, 80)', class: 'color-green' },
  { name: 'Yellow', hex: '#ffeb3b', rgb: 'rgb(255, 235, 59)', class: 'color-yellow' },
  { name: 'Orange', hex: '#ff9800', rgb: 'rgb(255, 152, 0)', class: 'color-orange' },
  { name: 'Purple', hex: '#9c27b0', rgb: 'rgb(156, 39, 176)', class: 'color-purple' },
  { name: 'Brown', hex: '#795548', rgb: 'rgb(121, 85, 72)', class: 'color-brown' },
  { name: 'Gray', hex: '#9e9e9e', rgb: 'rgb(158, 158, 158)', class: 'color-gray' },
];

/**
 * Get color information by name
 */
export function getColorInfo(colorName: string): ColorInfo | undefined {
  return PLANET_COLORS.find(color =>
    color.name.toLowerCase() === colorName.toLowerCase()
  );
}

/**
 * Get CSS class name for a color
 */
export function getColorClass(colorName: string): string {
  const colorInfo = getColorInfo(colorName);
  return colorInfo?.class || 'color-default';
}

/**
 * Get hex value for a color
 */
export function getColorHex(colorName: string): string {
  const colorInfo = getColorInfo(colorName);
  return colorInfo?.hex || '#9e9e9e';
}
