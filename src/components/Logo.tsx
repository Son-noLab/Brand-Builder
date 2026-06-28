export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-serif tracking-tight ${className}`}
      style={{ fontFamily: "var(--font-serif)" }}
    >
      no<span className="text-lab">.</span>Lab
    </span>
  );
}
