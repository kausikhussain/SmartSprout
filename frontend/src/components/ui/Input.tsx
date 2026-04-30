import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="w-full flex flex-col space-y-1.5">
        {label && (
          <label className="text-sm font-semibold text-slate-700 ml-1">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`px-4 py-3 bg-white border-2 border-slate-200 rounded-2xl outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 placeholder:text-slate-400 ${
            error ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-100' : ''
          } ${className}`}
          {...props}
        />
        {error && <p className="text-xs font-medium text-rose-500 ml-1">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
