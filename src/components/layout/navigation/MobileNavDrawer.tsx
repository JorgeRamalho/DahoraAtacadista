"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { headerActions, primaryNav, supportNav } from "@/lib/navigation";
import { OpenInAppTrigger } from "@/components/pwa/OpenInAppTrigger";
import { NavLink } from "./NavLink";

type MobileNavDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileNavDrawer({ open, onClose }: MobileNavDrawerProps) {
  useBodyScrollLock(open);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a, button")?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <button
        type="button"
        className="mobile-nav-backdrop"
        aria-label="Fechar menu"
        onClick={onClose}
        tabIndex={-1}
      />
      <div
        id="menu-mobile"
        ref={panelRef}
        className="mobile-nav-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
      >
        <nav className="container-page flex flex-col gap-1 py-5" aria-label="Mobile">
          <p className="mb-2 px-3 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-dahora-slate">
            Explorar
          </p>
          {primaryNav.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              label={link.shortLabel ?? link.label}
              onNavigate={onClose}
              className="mobile-nav-link"
            />
          ))}

          <p className="mb-2 mt-4 px-3 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-dahora-slate">
            Atendimento
          </p>
          {supportNav.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              label={link.label}
              onNavigate={onClose}
              className="mobile-nav-link"
            />
          ))}

          <div className="mt-4 px-3">
            <OpenInAppTrigger size="default" className="w-full justify-center" />
          </div>
          <div className="mt-4 flex flex-col gap-2 px-3 pb-2">
            <Link href={headerActions.cadastro.href} className="btn-secondary w-full" onClick={onClose}>
              {headerActions.cadastro.label}
            </Link>
            <Link href={headerActions.areaCliente.href} className="btn-primary w-full" onClick={onClose}>
              {headerActions.areaCliente.label}
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}