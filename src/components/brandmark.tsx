import Link from "next/link";

export function BrandMark({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      className={`brand${footer ? " brand-footer" : ""}`}
      href="/"
      aria-label="ReachForge home"
    >
      <span className="brand-word">
        Reach<span>Forge</span>
      </span>
    </Link>
  );
}
