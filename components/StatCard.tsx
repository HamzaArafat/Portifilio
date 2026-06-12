interface StatCardProps {
  value: string;
  label: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function StatCard({ value, label, className = "", style }: StatCardProps) {
  return (
    <div className={`stat-card px-6 py-5 ${className}`} style={style}>
      <div
        style={{
          fontFamily: "'Clash Display', sans-serif",
          fontWeight: 700,
          fontSize: "36px",
          color: "white",
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontFamily: "'Satoshi', sans-serif",
          fontWeight: 400,
          fontSize: "13px",
          color: "rgba(255,255,255,0.55)",
          marginTop: "4px",
          letterSpacing: "0.01em",
        }}
      >
        {label}
      </div>
    </div>
  );
}
