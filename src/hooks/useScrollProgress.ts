import { useState, useEffect } from 'react';

/**
 * Custom hook to track scroll progress
 * @param threshold - Scroll distance (in pixels) to reach 100% progress
 * @returns Current scroll progress (0 to 1)
 */
export const useScrollProgress = (threshold: number = 500): number => {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const position = window.scrollY;
            const progress = Math.min(position / threshold, 1);
            setScrollProgress(progress);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial call

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [threshold]);

    return scrollProgress;
};
