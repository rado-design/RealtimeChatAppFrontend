import React from 'react';
import { Loader2 } from 'lucide-react';
import './Button.scss';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    isLoading?: boolean;
    variant?: 'primary' | 'secondary' | 'social';
    icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
    children,
    isLoading,
    variant = 'primary',
    icon,
    className = '',
    ...props
}) => {
    return (
        <button
            className={`btn ${variant} ${className}`}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading ? (
                <Loader2 className="loader" size={24} />
            ) : (
                <>
                    {icon}
                    <span>{children}</span>
                </>
            )}
        </button>
    );
};

export default Button;
