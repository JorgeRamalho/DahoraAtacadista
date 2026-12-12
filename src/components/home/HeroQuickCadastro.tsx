"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatPhone } from "@/lib/utils/format";
import { saveHeroCadastroDraft } from "@/lib/cadastro-draft";

export function HeroQuickCadastro() {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    saveHeroCadastroDraft({
      nomeCompleto: nome.trim(),
      telefone,
      email: email.trim(),
    });
    router.push("/cadastro");
  }

  return (
    <form
      className="hero-quick-cadastro h-full w-full"
      onSubmit={handleSubmit}
      aria-labelledby="hero-cadastro-title"
      noValidate
    >
      <div className="hero-quick-cadastro__panel">
        <header className="hero-quick-cadastro__header">
          <p id="hero-cadastro-title" className="hero-quick-cadastro__title">
            Cadastro rápido
          </p>
          <p className="hero-quick-cadastro__lead">
            Dados básicos; senha e endereço na próxima etapa.
          </p>
        </header>

        <div className="hero-quick-cadastro__fields">
          <div className="hero-quick-cadastro__field">
            <label className="hero-quick-cadastro__label" htmlFor="hero-nome">
              Nome completo
            </label>
            <input
              id="hero-nome"
              name="nome"
              className="hero-quick-cadastro__input"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              autoComplete="name"
              required
              placeholder="Como você quer ser chamado"
            />
          </div>

          <div className="hero-quick-cadastro__field">
            <label className="hero-quick-cadastro__label" htmlFor="hero-telefone">
              Telefone / WhatsApp
            </label>
            <input
              id="hero-telefone"
              name="telefone"
              className="hero-quick-cadastro__input"
              value={telefone}
              onChange={(e) => setTelefone(formatPhone(e.target.value))}
              inputMode="tel"
              autoComplete="tel"
              required
              placeholder="(00) 00000-0000"
            />
          </div>

          <div className="hero-quick-cadastro__field">
            <label className="hero-quick-cadastro__label" htmlFor="hero-email">
              E-mail
            </label>
            <input
              id="hero-email"
              name="email"
              type="email"
              className="hero-quick-cadastro__input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
              placeholder="seu@email.com"
            />
          </div>
        </div>

        <div className="hero-quick-cadastro__actions">
          <button type="submit" className="hero-quick-cadastro__submit">
            Cadastrar
          </button>
          <p className="hero-quick-cadastro__footer">
            Já tem conta?{" "}
            <Link href="/area-cliente">Entrar</Link>
          </p>
        </div>
      </div>
    </form>
  );
}