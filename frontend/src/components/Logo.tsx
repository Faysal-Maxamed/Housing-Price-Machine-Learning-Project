import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span
        className={`grid h-9 w-9 place-items-center rounded-full ${
          light ? "bg-white text-primary" : "bg-primary text-white"
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
          <path d="M12 3.2 4 9.4V21h6.2v-6.2h3.6V21H20V9.4L12 3.2z" />
        </svg>
      </span>
      <span className={`text-[22px] font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        Horyaal
      </span>
    </Link>
  );
}
