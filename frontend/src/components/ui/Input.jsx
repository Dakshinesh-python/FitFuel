import { forwardRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

/**
 * Reusable Input component
 * Supports: text, email, password (with toggle), number, textarea
 */
const Input = forwardRef(
  (
    {
      label,
      error,
      hint,
      icon: Icon,
      type = 'text',
      className = '',
      containerClass = '',
      rows = 4,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    const fieldClass = `w-full bg-dark-600 border ${
      error ? 'border-red-500/60 focus:ring-red-500/20' : 'border-white/10 focus:border-brand-500/60 focus:ring-brand-500/20'
    } rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all duration-200 ${
      Icon ? 'pl-11' : ''
    } ${isPassword ? 'pr-11' : ''} ${className}`;

    return (
      <div className={`space-y-1.5 ${containerClass}`}>
        {label && (
          <label className="block text-sm font-medium text-slate-300">
            {label}
          </label>
        )}

        <div className="relative">
          {Icon && (
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
              <Icon size={16} />
            </div>
          )}

          {type === 'textarea' ? (
            <textarea ref={ref} rows={rows} className={fieldClass} {...props} />
          ) : (
            <input ref={ref} type={inputType} className={fieldClass} {...props} />
          )}

          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((p) => !p)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          )}
        </div>

        {error && <p className="text-red-400 text-xs">{error}</p>}
        {hint && !error && <p className="text-slate-500 text-xs">{hint}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
