/** Swatch colors for common catalog color names (API values are lower-cased). */
const COLOR_SWATCHES: Record<string, string> = {
  black: '#1f1f1f',
  đen: '#1f1f1f',
  white: '#ffffff',
  trắng: '#ffffff',
  gray: '#9ca3af',
  grey: '#9ca3af',
  xám: '#9ca3af',
  red: '#dc2626',
  đỏ: '#dc2626',
  blue: '#2563eb',
  'xanh dương': '#2563eb',
  navy: '#1e3a8a',
  'xanh navy': '#1e3a8a',
  green: '#16a34a',
  'xanh lá': '#16a34a',
  yellow: '#facc15',
  vàng: '#facc15',
  orange: '#f97316',
  cam: '#f97316',
  pink: '#ec4899',
  hồng: '#ec4899',
  purple: '#9333ea',
  tím: '#9333ea',
  brown: '#92400e',
  nâu: '#92400e',
  beige: '#e7d8c3',
  be: '#e7d8c3',
  cream: '#f5f0e1',
  kem: '#f5f0e1',
};

export function colorSwatch(name: string) {
  return COLOR_SWATCHES[name.trim().toLowerCase()];
}
