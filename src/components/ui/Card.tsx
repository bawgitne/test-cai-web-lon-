import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    hover?: boolean;
    className?: string;
}

export const Card: React.FC<CardProps> = ({
    children,
    hover = false,
    className = '',
    ...props
}) => {
    const baseStyles = "bg-white/[0.03] border border-white/5 rounded-2xl transition-all duration-300";
    const hoverStyles = hover ? "hover:bg-card-dark hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 group" : "";

    return (
        <div
            className={`${baseStyles} ${hoverStyles} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};
