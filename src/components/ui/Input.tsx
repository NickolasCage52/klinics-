import * as React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", error, label, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s/g, "-");
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-[var(--text-small)] font-medium text-foreground mb-1"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`w-full min-h-[52px] px-4 rounded-[var(--radius-md)] border-[1.5px] bg-background text-foreground 
            placeholder:text-muted text-base
            focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-light)]
            disabled:bg-surface disabled:cursor-not-allowed
            transition-[border-color,box-shadow] duration-150
            ${error ? "border-[var(--color-error)] focus:shadow-[0_0_0_3px_var(--color-error-light)]" : "border-border"}
            ${className}`}
          aria-invalid={error ? "true" : undefined}
          {...props}
        />
        {error && (
          <p
            className="mt-1 text-[var(--text-small)] text-[var(--color-error)]"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
