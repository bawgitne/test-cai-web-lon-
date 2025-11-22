import React from 'react';

interface AvatarProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    size?: 'sm' | 'md' | 'lg' | 'xl';
    className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
    size = 'md',
    className = '',
    alt,
    ...props
}) => {
    const baseStyles = "object-cover rounded-full border border-white/10";

    const sizes = {
        sm: "w-8 h-8",
        md: "w-10 h-10",
        lg: "w-16 h-16",
        xl: "w-24 h-24"
    };

    return (
        <img
            alt={alt || "Avatar"}
            className={`${baseStyles} ${sizes[size]} ${className}`}
            {...props}
        />
    );
};
