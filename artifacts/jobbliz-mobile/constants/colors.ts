/**
 * Design tokens synced from the sibling JobBliz web artifact (artifacts/jobbliz/src/index.css).
 * Primary identity: black/off-white/lime-green — dark-first theme.
 */

const colors = {
  light: {
    text: '#0c0c10',
    tint: '#beff33',
    background: '#f5f5f8',
    foreground: '#0c0c10',
    card: '#ffffff',
    cardForeground: '#0c0c10',
    primary: '#beff33',
    primaryForeground: '#0c0c10',
    secondary: '#f1f2f5',
    secondaryForeground: '#2c2c35',
    muted: '#f1f2f5',
    mutedForeground: '#6c7286',
    accent: '#f1f2f5',
    accentForeground: '#0c0c10',
    destructive: '#f23535',
    destructiveForeground: '#ffffff',
    border: '#e3e5ec',
    input: '#e3e5ec',
  },
  dark: {
    text: '#f5f5f8',
    tint: '#beff33',
    background: '#0c0c10',
    foreground: '#f5f5f8',
    card: '#101016',
    cardForeground: '#f5f5f8',
    primary: '#beff33',
    primaryForeground: '#0c0c10',
    secondary: '#1e1e26',
    secondaryForeground: '#f5f5f8',
    muted: '#1e1e26',
    mutedForeground: '#9ba2b4',
    accent: '#1e1e26',
    accentForeground: '#f5f5f8',
    destructive: '#f23535',
    destructiveForeground: '#ffffff',
    border: '#22222a',
    input: '#1e1e26',
  },

  // Border radius in px — matches web --radius: 0.375rem ≈ 6px
  radius: 6,
};

export default colors;
