interface SectionDividerProps {
  variant?: 'wave' | 'curve' | 'diagonal' | 'gradient';
  direction?: 'top' | 'bottom';
  fromColor?: string;
  toColor?: string;
}

const SectionDivider = ({ 
  variant = 'wave', 
  direction = 'bottom',
  fromColor = 'white',
  toColor = 'hsl(var(--secondary))'
}: SectionDividerProps) => {
  
  const renderWave = () => (
    <svg
      className={`w-full ${direction === 'top' ? 'rotate-180' : ''}`}
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      style={{ display: 'block' }}
    >
      <path
        d="M0,0 C150,100 350,0 600,50 C850,100 1050,0 1200,50 L1200,120 L0,120 Z"
        fill={direction === 'top' ? toColor : fromColor}
      />
    </svg>
  );

  const renderCurve = () => (
    <svg
      className={`w-full ${direction === 'top' ? 'rotate-180' : ''}`}
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      style={{ display: 'block' }}
    >
      <path
        d="M0,0 Q600,120 1200,0 L1200,120 L0,120 Z"
        fill={direction === 'top' ? toColor : fromColor}
      />
    </svg>
  );

  const renderDiagonal = () => (
    <svg
      className={`w-full ${direction === 'top' ? 'rotate-180' : ''}`}
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      style={{ display: 'block' }}
    >
      <path
        d="M0,120 L1200,0 L1200,120 Z"
        fill={direction === 'top' ? toColor : fromColor}
      />
    </svg>
  );

  const renderGradient = () => (
    <div 
      className="w-full h-24"
      style={{
        background: direction === 'top' 
          ? `linear-gradient(to bottom, ${toColor}, ${fromColor})`
          : `linear-gradient(to bottom, ${fromColor}, ${toColor})`
      }}
    />
  );

  const renderDivider = () => {
    switch (variant) {
      case 'curve':
        return renderCurve();
      case 'diagonal':
        return renderDiagonal();
      case 'gradient':
        return renderGradient();
      case 'wave':
      default:
        return renderWave();
    }
  };

  return (
    <div className="relative -mb-px">
      {renderDivider()}
    </div>
  );
};

export default SectionDivider;
