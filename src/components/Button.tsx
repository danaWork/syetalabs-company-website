interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'cta';
  onClick?: () => void;
  href?: string;
  style?: React.CSSProperties;
  target?: string;
  rel?: string;
}

export default function Button({
  children,
  variant = 'primary',
  onClick,
  href,
  style: customStyle,
  target,
  rel,
}: ButtonProps) {
  const baseClasses = 'px-6 py-2 font-medium inline-block transition duration-200 shadow-md hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244853]/30 active:shadow-md';

  const variants = {
    primary: `${baseClasses} text-white hover:opacity-90 rounded-full`,
    secondary: `${baseClasses} bg-white border-2 hover:bg-gray-50 rounded-xl`,
    cta: `${baseClasses} bg-white hover:bg-gray-100 rounded-xl`,
  };

  const primaryStyle = { backgroundColor: '#244853' };
  const secondaryStyle = { color: '#244853', borderColor: '#244853' };
  const ctaStyle = { color: '#244853' };

  const baseStyle = variant === 'primary' ? primaryStyle : variant === 'secondary' ? secondaryStyle : ctaStyle;
  const style = { ...baseStyle, ...customStyle };

  if (href) {
    return (
      <a href={href} className={variants[variant]} style={style} target={target} rel={rel}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={variants[variant]} style={style}>
      {children}
    </button>
  );
}
