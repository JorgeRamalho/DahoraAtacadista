"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";

type NavLinkProps = {
  href: string;
  label: string;
  onNavigate?: () => void;
  className?: string;
};

function isActivePath(pathname: string, href: string) {
  const base = href.split("#")[0] || "/";
  const hash = href.includes("#") ? href.split("#")[1] : "";
  if (hash && (pathname === "/" || pathname === base)) {
    return false;
  }
  if (base === "/" && !hash) return pathname === "/";
  return pathname === base || pathname.startsWith(`${base}/`);
}

function scrollToHash(href: string) {
  const hash = href.includes("#") ? href.split("#")[1] : "";
  if (!hash) return false;
  const target = document.getElementById(hash);
  if (!target) return false;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.pushState(null, "", href);
  return true;
}

export function NavLink({ href, label, onNavigate, className = "" }: NavLinkProps) {
  const pathname = usePathname() ?? "/";
  const active = isActivePath(pathname, href);

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const base = href.split("#")[0] || "/";
    const onSamePage =
      (base === "/" && pathname === "/") || (base !== "/" && pathname === base);

    if (onSamePage && scrollToHash(href)) {
      e.preventDefault();
    }
    onNavigate?.();
  };

  return (
    <Link
      href={href}
      className={`nav-link ${active ? "nav-link--active" : ""} ${className}`}
      aria-current={active && !href.includes("#") ? "page" : undefined}
      onClick={onClick}
    >
      {label}
    </Link>
  );
}