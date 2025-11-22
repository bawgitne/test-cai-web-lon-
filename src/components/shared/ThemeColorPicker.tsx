import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../../hooks/useTheme';

export const ThemeColorPicker: React.FC = () => {
    const { currentTheme, setTheme, availableThemes } = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Close when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={containerRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="group relative p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/30 transition-all duration-300 hover:scale-110"
                title="Chọn màu chủ đề"
            >
                <div className="relative w-6 h-6 flex items-center justify-center">
                    <span className="material-icons-sharp text-primary transition-colors duration-300">
                        palette
                    </span>
                </div>
                {/* Ripple effect */}
                <div className="absolute inset-0 rounded-full bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300"></div>
            </button>

            {/* Color Palette Popover */}
            {isOpen && (
                <div className="absolute left-0 top-full mt-3 p-3 bg-background-dark/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl min-w-[180px] animate-fade-in z-50 flex flex-col gap-2">
                    <div className="text-xs font-bold text-white/50 uppercase tracking-wider px-1 mb-1">
                        Màu chủ đề
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                        {availableThemes.map((theme) => (
                            <button
                                key={theme.id}
                                onClick={() => {
                                    setTheme(theme.id);
                                    setIsOpen(false);
                                }}
                                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110 border-2 ${currentTheme.id === theme.id
                                    ? 'border-white shadow-[0_0_10px_var(--color-primary)]'
                                    : 'border-transparent hover:border-white/20'
                                    }`}
                                style={{ backgroundColor: theme.colors.primary }}
                                title={theme.name}
                            >
                                {currentTheme.id === theme.id && (
                                    <span className="material-icons-sharp text-white text-[10px] drop-shadow-md">
                                        check
                                    </span>
                                )}
                            </button>
                        ))}

                        {/* Custom Color Input */}
                        <div className="relative w-8 h-8 rounded-full overflow-hidden transition-all hover:scale-110 border-2 border-white/10 hover:border-white/30 flex items-center justify-center bg-gradient-to-br from-red-500 via-green-500 to-blue-500">
                            <input
                                type="color"
                                className="absolute inset-0 w-[150%] h-[150%] -top-1/4 -left-1/4 opacity-0 cursor-pointer"
                                onInput={(e) => {
                                    setTheme(e.currentTarget.value);
                                }}
                                title="Tự chọn màu"
                            />
                            <span className="material-icons-sharp text-white text-[10px] drop-shadow-md pointer-events-none">
                                add
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
