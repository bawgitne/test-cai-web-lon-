import { useState, useEffect } from 'react';
import { THEMES, ThemeConfig, DEFAULT_THEME } from '../constants/themes';
import { generateThemePalette } from '../utils/colorUtils';

interface UseThemeReturn {
    currentTheme: ThemeConfig;
    setTheme: (themeIdOrHex: string) => void;
    availableThemes: ThemeConfig[];
}

/**
 * Custom hook for theme management
 * Handles localStorage persistence and CSS variable updates
 */
export const useTheme = (): UseThemeReturn => {
    const [currentTheme, setCurrentTheme] = useState<ThemeConfig>(() => {
        const savedId = localStorage.getItem('theme');
        const savedCustomColor = localStorage.getItem('customThemeColor');

        // If saved ID is 'custom' and we have a saved color, generate it
        if (savedId === 'custom' && savedCustomColor) {
            return {
                id: 'custom',
                name: 'Tự chọn',
                colors: generateThemePalette(savedCustomColor)
            };
        }

        return THEMES.find(t => t.id === savedId) || DEFAULT_THEME;
    });

    useEffect(() => {
        const root = document.documentElement;

        // Apply CSS variables directly
        root.style.setProperty('--color-primary', currentTheme.colors.primary);
        root.style.setProperty('--color-bg-dark', currentTheme.colors.bgDark);
        root.style.setProperty('--color-card-dark', currentTheme.colors.cardDark);
        root.style.setProperty('--color-bg-light', currentTheme.colors.bgLight);

        // Also set data-theme for any tailwind specific overrides if needed
        root.setAttribute('data-theme', currentTheme.id);

        localStorage.setItem('theme', currentTheme.id);
        if (currentTheme.id === 'custom') {
            localStorage.setItem('customThemeColor', currentTheme.colors.primary);
        }

        // Debug logging
        console.log('🎨 Theme changed to:', currentTheme.name);
    }, [currentTheme]);

    const setTheme = (themeIdOrHex: string) => {
        // Check if it's a preset theme ID
        const presetTheme = THEMES.find(t => t.id === themeIdOrHex);

        if (presetTheme) {
            setCurrentTheme(presetTheme);
        } else if (themeIdOrHex.startsWith('#')) {
            // It's a custom hex color
            const newTheme: ThemeConfig = {
                id: 'custom',
                name: 'Tự chọn',
                colors: generateThemePalette(themeIdOrHex)
            };
            setCurrentTheme(newTheme);
        }
    };

    return {
        currentTheme,
        setTheme,
        availableThemes: THEMES
    };
};
