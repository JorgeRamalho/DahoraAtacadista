"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { OpenInAppTrigger } from "@/components/pwa/OpenInAppTrigger";
import { useHeaderScrolled } from "@/hooks/useHeaderScrolled";
import { headerActions, primaryNav } from "@/lib/navigation";
import { MobileNavDrawer } from "@/components/layout/navigation/MobileNavDrawer";
import { NavLink } from "@/components/layout/navigation/NavLink";

export function Header() {
  const [open, setOpen] = useState(false);
  const scrolled = useHeaderScrolled();

  return (
    <header
      className={`site-header-bar border-b border-dahora-line/70 bg-dahora-cream/85 pt-[env(safe-area-inset-top,0px)] backdrop-blur-xl transition-shadow duration-200 ${
        scrolled ? "site-header-bar--scrolled" : ""
      }`}
    >
      <div className="container-page flex h-[4.25rem] items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Principal">
          {primaryNav.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} />
          ))}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <OpenInAppTrigger size="compact" />
          <Link href={headerActions.cadastro.href} className="btn-secondary !px-4 !py-2.5 text-sm">
            {headerActions.cadastro.label}
          </Link>
          <Link href={headerActions.areaCliente.href} className="btn-primary !px-4 !py-2.5 text-sm">
            {headerActions.areaCliente.label}
          </Link>
        </div>

        <button
          type="button"
          className="menu-toggle grid h-11 w-11 place-items-center rounded-xl border border-dahora-line bg-white xl:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      <MobileNavDrawer open={open} onClose={() => setOpen(false)} />
    </header>
  );
}