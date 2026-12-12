"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

function IconEye({ hidden }: { hidden?: boolean }) {
  if (hidden) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    );
  }
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

const LOGIN_PERKS = [
  {
    title: "Cartão digital",
    text: "Seu Dahora Card sempre à mão, sem precisar imprimir.",
  },
  {
    title: "Pontos e ofertas",
    text: "Acompanhe saldo e vantagens em tempo real.",
  },
  {
    title: "Atendimentos",
    text: "Veja tickets e dúvidas que você já abriu.",
  },
] as const;

function LoginFormFields() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [showSenha, setShowSenha] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);

  const emailOk = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()), [email]);
  const formReady = emailOk && senha.length >= 1;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!emailOk) {
      setError("Informe um e-mail válido.");
      setShake(true);
      return;
    }
    if (!senha) {
      setError("Informe sua senha.");
      setShake(true);
      return;
    }
    setLoading(true);
    setError("");

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, senha }),
        signal: controller.signal,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Falha no login.");
        setShake(true);
        return;
      }
      router.push("/area-cliente");
      router.refresh();
    } catch (err) {
      const timedOut = err instanceof DOMException && err.name === "AbortError";
      setError(
        timedOut
          ? "A API não respondeu a tempo. Confirme se o servidor está ativo."
          : "Erro de conexão. Tente novamente.",
      );
      setShake(true);
    } finally {
      window.clearTimeout(timer);
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className={`login-card ${shake ? "login-shake" : ""}`}
      onAnimationEnd={() => setShake(false)}
      noValidate
    >
      <header className="login-card__header">
        <p className="login-eyebrow">Acesso seguro</p>
        <h2 className="login-card__title font-display">Entrar na sua conta</h2>
        <p className="login-card__lede">
          Use o mesmo e-mail e senha do cadastro do Dahora Card.
        </p>
      </header>

      <p className="login-card__hint" aria-live="polite">
        {formReady ? "Tudo pronto — pode entrar." : "Preencha e-mail e senha para continuar."}
      </p>

      <div className="login-field">
        <label className="login-label" htmlFor="login-email">
          E-mail
        </label>
        <input
          id="login-email"
          type="email"
          className="login-input"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          autoComplete="email"
          inputMode="email"
          placeholder="voce@email.com"
          required
        />
      </div>

      <div className="login-field">
        <label className="login-label" htmlFor="login-senha">
          Senha
        </label>
        <div className="login-input-wrap">
          <input
            id="login-senha"
            type={showSenha ? "text" : "password"}
            className="login-input login-input-wrap__input"
            value={senha}
            onChange={(e) => {
              setSenha(e.target.value);
              if (error) setError("");
            }}
            autoComplete="current-password"
            placeholder="Sua senha do cadastro"
            required
          />
          <button
            type="button"
            className="login-password-toggle"
            onClick={() => setShowSenha((v) => !v)}
            aria-label={showSenha ? "Ocultar senha" : "Mostrar senha"}
            aria-pressed={showSenha}
            aria-controls="login-senha"
          >
            <IconEye hidden={showSenha} />
          </button>
        </div>
      </div>

      {error && (
        <p className="login-alert" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="login-submit" disabled={loading}>
        {loading ? (
          <>
            <span className="login-spinner" aria-hidden />
            Entrando…
          </>
        ) : (
          "Entrar na Área do Cliente"
        )}
      </button>

      <p className="login-card__footer">
        Ainda não tem cartão?{" "}
        <Link href="/cadastro" className="login-link">
          Cadastre-se
        </Link>
      </p>
    </form>
  );
}

export function ClienteLoginExperience() {
  const [activePerk, setActivePerk] = useState(0);

  return (
    <section className="login-section">
      <div className="container-page login-experience">
        <div className="login-aside">
          <p className="login-eyebrow login-hero__eyebrow">Acesso seguro</p>
          <h1 className="login-hero__title font-display">Área do Cliente</h1>
          <p className="login-hero__desc">
            Entre com o e-mail e a senha do cadastro do Dahora Card para ver cartão, pontos e
            atendimentos.
          </p>

          <p className="login-aside__intro">
            Tudo em um só lugar, com a mesma identidade visual do atacado — quente, clara e direta.
          </p>

          <ul className="login-perks" role="list">
            {LOGIN_PERKS.map((item, index) => {
              const isActive = activePerk === index;
              return (
                <li key={item.title}>
                  <button
                    type="button"
                    className={`login-perk ${isActive ? "login-perk--active" : ""}`}
                    onMouseEnter={() => setActivePerk(index)}
                    onFocus={() => setActivePerk(index)}
                    onClick={() => setActivePerk(index)}
                    aria-expanded={isActive}
                  >
                    <span className="login-perk__dot" aria-hidden />
                    <span className="login-perk__body">
                      <span className="login-perk__title">{item.title}</span>
                      {isActive ? (
                        <span className="login-perk__text">{item.text}</span>
                      ) : null}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <LoginFormFields />
      </div>
    </section>
  );
}

/** @deprecated Use ClienteLoginExperience — mantido para imports legados. */
export function LoginForm() {
  return <LoginFormFields />;
}