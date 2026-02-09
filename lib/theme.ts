export const lightTheme = {
    name: 'light',
    colors: {
        primary: '#2563eb',
        secondary: '#7c3aed',
        accent: '#f59e0b',
        background: '#ffffff',
        surface: '#f8fafc',
        text: '#1e293b',
        textSecondary: '#64748b',
        border: '#e2e8f0',
        hover: '#f1f5f9',
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
    },
    shadows: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    },
};

export const darkTheme = {
    name: 'dark',
    colors: {
        primary: '#3b82f6',
        secondary: '#8b5cf6',
        accent: '#fbbf24',
        background: '#0f172a',
        surface: '#1e293b',
        text: '#f1f5f9',
        textSecondary: '#94a3b8',
        border: '#334155',
        hover: '#334155',
        success: '#34d399',
        error: '#f87171',
        warning: '#fbbf24',
    },
    shadows: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.4)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.6)',
    },
};

export const breakpoints = {
    mobile: '350px',
    tablet: '768px',
    desktop: '1024px',
    wide: '1440px',
};

export type Theme = typeof lightTheme;
