export const colors = {
  // Dark Instagram-like theme
  background: '#0F172A', // slate-900
  surface: '#1E293B', // slate-800
  surfaceMuted: '#334155', // slate-700
  surfaceElevated: '#475569', // slate-600
  textPrimary: '#FFFFFF',
  textSecondary: '#E2E8F0', // slate-200
  textMuted: '#94A3B8', // slate-400
  primary: '#A855F7', // purple-500
  primarySoft: '#C084FC', // purple-400
  accentSunrise: '#EC4899', // pink-500
  accentSunset: '#F43F5E', // rose-500
  accentCitrus: '#F59E0B', // amber-500
  accentOcean: '#3B82F6', // blue-500
  border: '#334155', // slate-700
  shadow: 'rgba(0, 0, 0, 0.3)',
  success: '#10B981', // emerald-500
  error: '#EF4444', // red-500
  warning: '#F59E0B', // amber-500
  // Gradient colors
  gradientPurple: '#A855F7',
  gradientPink: '#EC4899',
  gradientOrange: '#F97316',
} as const;

export type ColorToken = keyof typeof colors;
