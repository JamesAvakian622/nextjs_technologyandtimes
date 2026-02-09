'use client';

import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { lightTheme, darkTheme, Theme } from '@/lib/theme';

interface ThemeContextType {
    theme: Theme;
    isDark: boolean;
    toggleTheme: () => void;
    mounted: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
};

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
    const [mounted, setMounted] = useState(false);
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('theme');
        setIsDark(saved === 'dark');
        setMounted(true);
    }, []);

    useEffect(() => {
        if (mounted) {
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        }
    }, [isDark, mounted]);

    const theme = isDark ? darkTheme : lightTheme;

    const toggleTheme = useCallback(() => {
        setIsDark(prev => !prev);
    }, []);

    return (
        <ThemeContext.Provider value={{ theme, isDark, toggleTheme, mounted }}>
            {children}
        </ThemeContext.Provider>
    );
};
