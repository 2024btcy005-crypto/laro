export const LIGHT_COLORS = {
    primary: '#056f36',   // Laro Dark Green
    secondary: '#10b981', // Laro Mid Green
    accent: '#22c55e',    // Laro Vibrant Green
    background: '#FFFFFF', // White
    zippitGreen: '#056f36',
    white: '#FFFFFF',
    black: '#0f172a',
    gray: '#64748b',
    lightGray: '#f8fafc',
    border: '#e2e8f0',
    card: '#FFFFFF',
    surface: '#f8fafc',
    text: '#0f172a',
    textSecondary: '#64748b',
    primaryLight: '#f0fdf4',
    primaryBorder: '#bbf7d0',
    pureWhite: '#FFFFFF',
    pureBlack: '#000000',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444'
};

export const DARK_COLORS = {
    primary: '#10b981',   // Luminous Emerald Green for high contrast on dark
    secondary: '#34d399',
    accent: '#4ade80',
    background: '#0b1120', // Midnight / Deep Dark Slate
    zippitGreen: '#10b981',
    white: '#1e293b',     // Card Surface
    black: '#f8fafc',     // Text Primary
    gray: '#94a3b8',      // Text Secondary
    lightGray: '#1e293b',
    border: '#334155',
    card: '#1e293b',
    surface: '#0f172a',
    text: '#f8fafc',
    textSecondary: '#94a3b8',
    primaryLight: 'rgba(16, 185, 129, 0.15)',
    primaryBorder: 'rgba(16, 185, 129, 0.3)',
    pureWhite: '#FFFFFF',
    pureBlack: '#000000',
    success: '#34d399',
    warning: '#fbbf24',
    error: '#f87171'
};

export const COLORS = LIGHT_COLORS; // Default for legacy support

export const CONSTANTS = {
    CURRENCY: '₹',
    CURRENCY_NAME: 'Laro Coins',
    LOYALTY_SYMBOL: 'Pts'
};

export const THEME = {
    colors: COLORS,
    spacing: {
        xs: 4,
        sm: 8,
        md: 16,
        lg: 24,
        xl: 32
    },
    borderRadius: {
        sm: 8,
        md: 12,
        lg: 20,
        round: 50
    }
};
