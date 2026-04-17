import React from 'react';
import './Input.scss';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    rightElement?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, rightElement, className = '', ...props }, ref) => {
        return (
            <div className={`input-container ${className}`}>
                <div className="label-row">
                    <label htmlFor={props.id || props.name}>{label}</label>
                    {rightElement}
                </div>
                <div className="input-wrapper">
                    <input
                        {...props}
                        ref={ref}
                        className={error ? 'error' : ''}
                    />
                </div>
                {error && <span className="error-message">{error}</span>}
            </div>
        );
    }
);

Input.displayName = 'Input';

export default Input;
