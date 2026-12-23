import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="hero-band mt-12">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-md text-sm leading-7 text-white/80">
            Horyaal estimates California neighbourhood median house value with a trained model.
            Screening only — not a legal appraisal.
          </p>
        </div>
        <div>
          <p className="text-sm font-bold text-white">Explore</p>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li>
              <Link href="/houses">Houses</Link>
            </li>
            <li>
              <Link href="/predict">Predict</Link>
            </li>
            <li>
              <Link href="/about">About us</Link>
            </li>
            <li>
              <Link href="/about/model">The model</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold text-white">Company</p>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <Link href="/admin">Admin</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 py-4 text-center text-xs text-white/60">
        Horyaal · California Housing · Challenge 2026
      </div>
    </footer>
  );
}
