interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: 'copper' | 'white' | 'espresso';
}

export default function Spinner({ size = 'md', color = 'copper' }: SpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  };

  const colorClasses = {
    copper: 'border-copper border-t-transparent',
    white: 'border-white border-t-transparent',
    espresso: 'border-espresso border-t-transparent',
  };

  return (
    <div
      className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full animate-spin`}
      role="status"
      aria-label="Loading"
    />
  );
}
