import React from "react";
import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "gradient" | "glass" | "danger" | "success";
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  type = "button",
  disabled = false,
  fullWidth = false,
  icon,
  iconPosition = "left",
  className = "",
  loading = false,
}) => {
  const baseStyles = "relative font-medium rounded-xl transition-all duration-300 flex items-center justify-center group";
  
  const variants = {
    primary: "bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:shadow-lg hover:shadow-pink-500/30 disabled:from-pink-500/50 disabled:to-purple-500/50",
    secondary: "bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-lg hover:shadow-blue-500/30 disabled:from-blue-500/50 disabled:to-cyan-500/50",
    outline: "border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white disabled:border-pink-500/50 disabled:text-pink-500/50",
    gradient: "bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white hover:shadow-lg hover:shadow-purple-500/30 animate-gradient disabled:opacity-50",
    glass: "glass-effect text-white hover:bg-white/20 disabled:opacity-50",
    danger: "bg-gradient-to-r from-red-500 to-rose-500 text-white hover:shadow-lg hover:shadow-red-500/30 disabled:from-red-500/50 disabled:to-rose-500/50",
    success: "bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-lg hover:shadow-green-500/30 disabled:from-green-500/50 disabled:to-emerald-500/50",
  };

  const sizes = {
    xs: "px-3 py-1.5 text-xs",
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-2.5 text-sm",
    lg: "px-8 py-3 text-base",
    xl: "px-10 py-4 text-lg",
  };

  const widthStyles = fullWidth ? "w-full" : "";
  const disabledStyles = disabled || loading ? "cursor-not-allowed opacity-60" : "cursor-pointer";
  const loadingStyles = loading ? "relative !text-transparent" : "";

  const buttonContent = (
    <>
      {/* Loading Spinner */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {/* Icon and Content */}
      <span className={`flex items-center gap-2 ${loading ? 'invisible' : ''}`}>
        {icon && iconPosition === "left" && (
          <span className="group-hover:scale-110 transition-transform">
            {icon}
          </span>
        )}
        <span>{children}</span>
        {icon && iconPosition === "right" && (
          <span className="group-hover:translate-x-1 transition-transform">
            {icon}
          </span>
        )}
      </span>
    </>
  );

  const combinedClassName = `
    ${baseStyles}
    ${variants[variant]}
    ${sizes[size]}
    ${widthStyles}
    ${disabledStyles}
    ${loadingStyles}
    ${className}
  `.replace(/\s+/g, " ").trim();

  if (href) {
    return (
      <Link
        href={href}
        className={combinedClassName}
        onClick={disabled ? (e) => e.preventDefault() : onClick}
      >
        {buttonContent}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={combinedClassName}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {buttonContent}
    </button>
  );
};

// Variant Examples Component
export const ButtonExamples: React.FC = () => {
  const variants = [
    "primary",
    "secondary",
    "outline",
    "gradient",
    "glass",
    "danger",
    "success"
  ] as const;

  const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

  return (
    <div className="space-y-8 p-6 bg-gray-900 rounded-2xl">
      {/* Variants Section */}
      <div className="space-y-4">
        <h3 className="text-white font-bold text-lg">Button Variants</h3>
        <div className="flex flex-wrap gap-4">
          {variants.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant.charAt(0).toUpperCase() + variant.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {/* Sizes Section */}
      <div className="space-y-4">
        <h3 className="text-white font-bold text-lg">Button Sizes</h3>
        <div className="flex flex-wrap items-center gap-4">
          {sizes.map((size) => (
            <Button key={size} size={size} variant="primary">
              {size.toUpperCase()}
            </Button>
          ))}
        </div>
      </div>

      {/* States Section */}
      <div className="space-y-4">
        <h3 className="text-white font-bold text-lg">Button States</h3>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary">Normal</Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
          <Button variant="primary" loading>
            Loading
          </Button>
          <Button variant="primary" fullWidth>
            Full Width
          </Button>
        </div>
      </div>

      {/* With Icons Section */}
      <div className="space-y-4">
        <h3 className="text-white font-bold text-lg">With Icons</h3>
        <div className="flex flex-wrap gap-4">
          <Button 
            variant="gradient" 
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            }
          >
            Add to Cart
          </Button>
          <Button 
            variant="primary" 
            iconPosition="right"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            }
          >
            Continue
          </Button>
          <Button 
            variant="outline" 
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            }
          >
            Wishlist
          </Button>
        </div>
      </div>
    </div>
  );
};

// Icon Button Component
interface IconButtonProps {
  icon: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "glass" | "danger" | "success";
  size?: "xs" | "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  label?: string;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  variant = "primary",
  size = "md",
  href,
  onClick,
  type = "button",
  disabled = false,
  className = "",
  label,
}) => {
  const baseStyles = "relative rounded-xl transition-all duration-300 flex items-center justify-center group";
  
  const variants = {
    primary: "bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:shadow-lg hover:shadow-pink-500/30 disabled:from-pink-500/50 disabled:to-purple-500/50",
    secondary: "bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-lg hover:shadow-blue-500/30 disabled:from-blue-500/50 disabled:to-cyan-500/50",
    outline: "border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white disabled:border-pink-500/50 disabled:text-pink-500/50",
    glass: "glass-effect text-white hover:bg-white/20 disabled:opacity-50",
    danger: "bg-gradient-to-r from-red-500 to-rose-500 text-white hover:shadow-lg hover:shadow-red-500/30 disabled:from-red-500/50 disabled:to-rose-500/50",
    success: "bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-lg hover:shadow-green-500/30 disabled:from-green-500/50 disabled:to-emerald-500/50",
  };

  const sizes = {
    xs: "w-7 h-7",
    sm: "w-9 h-9",
    md: "w-11 h-11",
    lg: "w-14 h-14",
  };

  const iconSizes = {
    xs: "w-3.5 h-3.5",
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  const disabledStyles = disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer";

  const combinedClassName = `
    ${baseStyles}
    ${variants[variant]}
    ${sizes[size]}
    ${disabledStyles}
    ${className}
  `.replace(/\s+/g, " ").trim();

  const content = (
    <>
      <span className={`${iconSizes[size]} group-hover:scale-110 transition-transform`}>
        {icon}
      </span>
      {label && <span className="sr-only">{label}</span>}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={combinedClassName}
        onClick={disabled ? (e) => e.preventDefault() : onClick}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={combinedClassName}
      onClick={onClick}
      disabled={disabled}
    >
      {content}
    </button>
  );
};

// Button Group Component
interface ButtonGroupProps {
  children: React.ReactNode;
  orientation?: "horizontal" | "vertical";
  spacing?: "none" | "sm" | "md" | "lg";
  className?: string;
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({
  children,
  orientation = "horizontal",
  spacing = "md",
  className = "",
}) => {
  const spacingStyles = {
    none: orientation === "horizontal" ? "space-x-0" : "space-y-0",
    sm: orientation === "horizontal" ? "space-x-2" : "space-y-2",
    md: orientation === "horizontal" ? "space-x-4" : "space-y-4",
    lg: orientation === "horizontal" ? "space-x-6" : "space-y-6",
  };

  const orientationStyles = orientation === "horizontal" 
    ? "flex flex-row items-center" 
    : "flex flex-col";

  const combinedClassName = `
    ${orientationStyles}
    ${spacingStyles[spacing]}
    ${className}
  `.replace(/\s+/g, " ").trim();

  return (
    <div className={combinedClassName}>
      {children}
    </div>
  );
};

export default Button;