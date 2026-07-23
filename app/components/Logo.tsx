type LogoProps = {
  size?: number;
  color?: string;
  className?: string;
};

export default function Logo({
  size = 40,
  color = "#111111",
  className = "",
}: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-60 -60 620 953.33"
      width={size}
      height={(size * 953.33) / 620}
      className={className}
      aria-label="TINTI Architecture"
      role="img"
    >
      {/* Barre verticale */}
      <rect
        x="166.67"
        y="0"
        width="41.67"
        height="833.33"
        fill={color}
      />

      {/* Barre horizontale */}
      <rect
        x="0"
        y="0"
        width="250"
        height="4.17"
        fill={color}
      />

      {/* Diagonale */}
      <polygon
        points="250 229.78 250 338.66 454.9 833.33 500 833.33 250 229.78"
        fill={color}
      />
    </svg>
  );
}