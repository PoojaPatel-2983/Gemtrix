import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface CommonButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
  href?: string;
  onClick?: () => void;
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

const CommonButton = ({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  icon: Icon,
  iconPosition = 'right',
  className = '',
  disabled = false,
  type = 'button',
}: CommonButtonProps) => {
  const baseStyles = 'font-ethnocentric font-medium rounded-xl transition-all duration-300 inline-flex items-center justify-center gap-2 relative overflow-hidden';

  const variantStyles = {
    primary: 'bg-primary text-white hover:bg-primary/90 shadow-lg hover:shadow-2xl',
    secondary: 'bg-luxury-50 text-primary border-[1px] border-primary hover:bg-luxury-100 hover:border-primary/80',
    outline: 'border-[1px] border-primary text-primary hover:bg-luxury-50 hover:border-primary/80',
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const buttonClasses = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''
    }`;

  const buttonVariants = {
    initial: { scale: 1 },
    // hover: { 
    //   scale: disabled ? 1 : 1.05,
    // },
    tap: {
      scale: disabled ? 1 : 0.97,
    },
  };

  const iconVariants = {
    initial: { x: 0 },
    hover: {
      x: iconPosition === 'right' ? 3 : -3,
    },
  };

  const shimmerVariants = {
    initial: { x: '-100%' },
    hover: {
      x: '100%',
    }
  };

  const content = (
    <>
      {/* Shimmer effect */}
      <motion.div
        variants={shimmerVariants}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        style={{ width: '50%' }}
      />
      {Icon && iconPosition === 'left' && (
        <motion.div variants={iconVariants}>
          <Icon className="h-4 w-4" />
        </motion.div>
      )}
      <span className="relative z-10">{children}</span>
      {Icon && iconPosition === 'right' && (
        <motion.div variants={iconVariants}>
          <Icon className="h-4 w-4" />
        </motion.div>
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className="inline-block">
        <motion.div
          variants={buttonVariants}
          initial="initial"
          whileHover="hover"
          whileTap="tap"
          className={buttonClasses}
          transition={{
            duration: 0.3,
            ease: [0.4, 0, 0.2, 1]
          }}
        >
          {content}
        </motion.div>
      </Link>
    );
  }

  if (href) {
    return (
      <motion.a
        variants={buttonVariants}
        initial="initial"
        whileHover="hover"
        whileTap="tap"
        href={href}
        className={buttonClasses}
        target="_blank"
        rel="noopener noreferrer"
        transition={{
          duration: 0.3,
          ease: [0.4, 0, 0.2, 1]
        }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      variants={buttonVariants}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
      onClick={onClick}
      className={buttonClasses}
      disabled={disabled}
      type={type}
      transition={{
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1]
      }}
    >
      {content}
    </motion.button>
  );
};

export default CommonButton;
