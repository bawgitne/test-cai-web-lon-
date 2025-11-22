import React from 'react';

interface AppBackgroundProps {
    backgroundImage: string;
    scrollProgress: number;
}

/**
 * Universal background layer with scroll-based effects
 * Handles image blur, fade, and gradient overlays
 */
export const AppBackground: React.FC<AppBackgroundProps> = ({
    backgroundImage,
    scrollProgress
}) => {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none select-none h-full w-full bg-background-dark">
            {/* Image Layer with Scroll Blur & Fade Out */}
            <div
                className="w-full h-full transition-all duration-100 ease-out"
                style={{
                    filter: `blur(${scrollProgress * 12}px)`,
                    opacity: 1 - (scrollProgress * 0.6)
                }}
            >
                <img
                    src={backgroundImage}
                    alt="Background"
                    className="w-full h-full object-cover opacity-80"
                />
            </div>

            {/* Dynamic Dark Overlay: Fades IN as you scroll down */}
            <div
                className="absolute inset-0 bg-background-dark transition-opacity duration-100 ease-out"
                style={{ opacity: Math.max(scrollProgress * 0.98, 0) }}
            />

            {/* Static Gradients for readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-dark/20 to-background-dark" />
            <div className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-background-dark via-background-dark/80 to-transparent" />
        </div>
    );
};
