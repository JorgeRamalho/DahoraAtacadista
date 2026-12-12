"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Links antigos `/#cadastro` na home passam a abrir a página dedicada. */
export function CadastroHashRedirect() {
  const router = useRouter();

  useEffect(() => {
    if (window.location.hash === "#cadastro") {
      router.replace("/cadastro");
    }
  }, [router]);

  return null;
}