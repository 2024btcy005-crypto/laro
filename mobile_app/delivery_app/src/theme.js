export const LIGHT_COLORS = {
    primary: '#db2777',   // Vibrant Pink (Tailwind pink-600)
    secondary: '#1e293b', // Premium Navy (Tailwind slate-800)
    accent: '#f472b6',    // Soft Pink
    background: '#f8fafc', // Clean light gray/blue background
    white: '#ffffff',
    black: '#0f172a',      // Rich Black
    gray: '#64748b',
    lightGray: '#f1f5f9',
    success: '#10b981',    // Emerald Green
    warning: '#f59e0b',    // Amber
    danger: '#ef4444',     // Red
};

export const DARK_COLORS = {
    primary: '#f472b6',   // Bright Pink Accent for dark background contrast
    secondary: '#f8fafc',
    accent: '#fb7185',
    background: '#0b1120', // Midnight / OLED Dark Slate
    white: '#1e293b',     // Card Surface
    black: '#f8fafc',     // Text Primary
    gray: '#94a3b8',      // Text Secondary
    lightGray: '#1e293b',
    border: '#334155',
    card: '#1e293b',
    surface: '#0f172a',
    text: '#f8fafc',
    textSecondary: '#94a3b8',
    success: '#34d399',
    warning: '#fbbf24',
    danger: '#f87171',
};

export const COLORS = LIGHT_COLORS;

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
        sm: 10,
        md: 15,
        lg: 20,
        round: 50
    }
};
