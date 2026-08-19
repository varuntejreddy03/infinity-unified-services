import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  to?: string;
  variant?: 'primary' | 'outline' | 'gold' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const base = 'inline-flex items-center gap-2 font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2';

const variants = {
  primary: 'bg-navy-800 text-white hover:bg-navy-700 focus-visible:outline-navy-800',
  outline: 'border-2 border-navy-800 text-navy-900 hover:bg-navy-800 hover:text-white focus-visible:outline-navy-800',
  gold: 'bg-gold-500 text-navy-900 hover:bg-gold-400 focus-visible:outline-gold-500',
  ghost: 'text-navy-800 hover:text-gold-500 focus-visible:outline-navy-800',
};

const sizes = {
  sm: 'px-4 py-2 text-sm rounded',
  md: 'px-6 py-3 text-sm rounded',
  lg: 'px-8 py-4 text-base rounded',
};

export default function Button({ children, href, to, variant = 'primary', size = 'md', arrow, className = '', onClick, type = 'button', disabled }: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />}
    </>
  );

  if (to) return <Link to={to} className={`group ${cls}`}>{content}</Link>;
  if (href) return <a href={href} className={`group ${cls}`} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>{content}</a>;
  return <button type={type} onClick={onClick} disabled={disabled} className={`group ${cls} disabled:opacity-60 disabled:cursor-not-allowed`}>{content}</button>;
}
