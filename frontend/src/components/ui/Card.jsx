import { motion } from 'framer-motion';

/**
 * Reusable Card component
 *
 * variant: 'default' | 'glass' | 'bordered' | 'gradient'
 */
const Card = ({
  children,
  variant = 'default',
  animate = false,
  className = '',
  onClick,
  ...props
}) => {
  const variants = {
    default:  'bg-dark-700 border border-white/8 rounded-2xl',
    glass:    'bg-dark-700/60 backdrop-blur-xl border border-white/8 rounded-2xl',
    bordered: 'bg-dark-800 border border-white/12 rounded-2xl',
    gradient: 'bg-gradient-to-br from-brand-500/10 to-accent-500/10 border border-brand-500/20 rounded-2xl',
  };

  const base = `p-6 ${variants[variant]} ${onClick ? 'cursor-pointer' : ''} ${className}`;

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        whileHover={onClick ? { scale: 1.01, y: -2 } : undefined}
        onClick={onClick}
        className={base}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div onClick={onClick} className={base} {...props}>
      {children}
    </div>
  );
};

// Convenience sub-components
Card.Header = ({ children, className = '' }) => (
  <div className={`mb-4 ${className}`}>{children}</div>
);

Card.Title = ({ children, className = '' }) => (
  <h3 className={`text-lg font-semibold text-white ${className}`}>{children}</h3>
);

Card.Body = ({ children, className = '' }) => (
  <div className={className}>{children}</div>
);

export default Card;
