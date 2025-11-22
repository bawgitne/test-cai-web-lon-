export interface ThemeConfig {
    id: string;
    name: string;
    colors: {
        primary: string;
        bgDark: string;
        cardDark: string;
        bgLight: string;
    };
}

export const THEMES: ThemeConfig[] = [
    {
        id: 'green',
        name: 'Xanh Lá',
        colors: {
            primary: '#13ec6a',
            bgDark: '#102217',
            cardDark: '#1a2e22',
            bgLight: '#f6f8f7',
        },
    },
    {
        id: 'orange',
        name: 'Cam',
        colors: {
            primary: '#e67939',
            bgDark: '#221410',
            cardDark: '#2e1e1a',
            bgLight: '#f8f7f6',
        },
    },
    {
        id: 'blue',
        name: 'Xanh Dương',
        colors: {
            primary: '#3b82f6',
            bgDark: '#0f172a',
            cardDark: '#1e293b',
            bgLight: '#f1f5f9',
        },
    },
    {
        id: 'purple',
        name: 'Tím',
        colors: {
            primary: '#a855f7',
            bgDark: '#1e1024',
            cardDark: '#2d1b36',
            bgLight: '#f3e8ff',
        },
    },
    {
        id: 'pink',
        name: 'Hồng',
        colors: {
            primary: '#ec4899',
            bgDark: '#241019',
            cardDark: '#361b25',
            bgLight: '#fce7f3',
        },
    },
    {
        id: 'cyan',
        name: 'Cyan',
        colors: {
            primary: '#06b6d4',
            bgDark: '#082024',
            cardDark: '#103036',
            bgLight: '#ecfeff',
        },
    },
];

export const DEFAULT_THEME = THEMES[0];
