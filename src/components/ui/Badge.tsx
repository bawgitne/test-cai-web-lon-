import React from 'react';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: 'default' | 'outline' | 'primary';
    className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
    children,
    variant = 'default',
    className = '',
    ...props
}) => {
    const baseStyles = "px-2 py-0.5 rounded text-xs font-medium inline-flex items-center justify-center";

    const variants = {
        default: "bg-white/5 text-white/70",
        outline: "border border-white/10 text-white/70",
        primary: "bg-primary/10 text-primary"
    };

    return (
        <span
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </span>
    );
};
