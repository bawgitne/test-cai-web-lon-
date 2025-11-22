/**
 * Converts a Hex color to HSL
 * @param hex Hex color string (e.g. #13ec6a)
 * @returns Object with h, s, l values
 */
export const hexToHSL = (hex: string) => {
    let result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return { h: 0, s: 0, l: 0 };

    let r = parseInt(result[1], 16);
    let g = parseInt(result[2], 16);
    let b = parseInt(result[3], 16);

    r /= 255;
    g /= 255;
    b /= 255;

    let max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
        let d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }

    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
};

/**
 * Converts HSL to Hex
 */
export const hslToHex = (h: number, s: number, l: number) => {
    l /= 100;
    const a = s * Math.min(l, 1 - l) / 100;
    const f = (n: number) => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
};

/**
 * Generates a theme palette from a primary color
 * @param primaryHex Primary color in Hex
 */
export const generateThemePalette = (primaryHex: string) => {
    const { h } = hexToHSL(primaryHex);

    // Generate dark background (very dark, low saturation)
    // Keep hue, reduce saturation to ~30-40%, lightness to ~10%
    const bgDark = hslToHex(h, 30, 10);

    // Generate card background (slightly lighter than bgDark)
    // Keep hue, reduce saturation to ~25-35%, lightness to ~15%
    const cardDark = hslToHex(h, 25, 14);

    // Generate light background (very light)
    const bgLight = hslToHex(h, 10, 97);

    return {
        primary: primaryHex,
        bgDark,
        cardDark,
        bgLight
    };
};
