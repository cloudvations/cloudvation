import React from 'react';

type CloudvationIconProps = {
  size?: number;
  color?: string;
};

export function CloudvationIcon({
  size = 100,
  color = '#043F77',
}: CloudvationIconProps) {
  const wing = `
    M 264 55
    C 290 29, 312 5, 360 5
    C 397 5, 427 20, 445 40
    Q 453 49, 443 59
    L 315 186
    C 301 200, 283 205, 264 205
    C 245 205, 227 198, 213 184
    L 84 56
    Q 74 47, 84 37
    C 105 17, 132 5, 165 5
    C 205 5, 235 29, 264 55
    Z
  `;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 628 626"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      aria-label="Cloudvation logo"
      role="img"
    >
      <g fill={color}>
        {[0, 90, 180, 270].map((angle) => (
          <path key={angle} d={wing} transform={`rotate(${angle} 264 263)`} />
        ))}
      </g>
    </svg>
  );
}

type CloudvationLogoProps = {
  height?: number;
  showText?: boolean;
  className?: string;
  color?: string;
};

export const CloudvationLogo = ({
  height = 80,
  showText = true,
  className = '',
  color = '#043F77',
}: CloudvationLogoProps) => (
  <span
    className={`cloudvation-logo-container ${className}`}
    style={{
      alignItems: 'center',
      display: 'inline-flex',
      gap: Math.round(height * 0.28),
      height,
      userSelect: 'none',
    }}
  >
    <CloudvationIcon size={height} color={color} />
    {showText && (
      <span
        style={{
          color,
          fontSize: Math.round(height * 0.6),
          fontWeight: 800,
          letterSpacing: '-0.6px',
          lineHeight: 1,
        }}
      >
        Cloudvation
      </span>
    )}
  </span>
);

export default CloudvationLogo;
