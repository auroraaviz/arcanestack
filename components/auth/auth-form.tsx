"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { signIn, signUp, type AuthFormState } from "@/lib/supabase/auth-actions";

function SubmitButton({ registering }: { registering: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button className="min-h-12 w-full rounded-xl bg-peach px-4 py-3 font-semibold text-night transition-colors hover:bg-parchment focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-peach disabled:cursor-wait disabled:opacity-60" disabled={pending}>
      {pending ? "Un momento…" : registering ? "Crear cuenta" : "Iniciar sesión"}
    </button>
  );
}

function ArcaneBackdrop() {
  return (
    <svg aria-hidden="true" viewBox="0 0 640 640" fill="none" className="pointer-events-none absolute left-1/2 top-1/2 h-[min(94vw,48rem)] w-[min(94vw,48rem)] -translate-x-1/2 -translate-y-1/2 text-lilac/20">
      <circle cx="320" cy="320" r="270" stroke="currentColor" />
      <circle cx="320" cy="320" r="225" stroke="currentColor" />
      <path d="M320 30 571 175v290L320 610 69 465V175L320 30Zm0 105 160 92v186l-160 92-160-92V227l160-92Z" stroke="currentColor" />
      <circle cx="320" cy="320" r="8" fill="currentColor" />
    </svg>
  );
}

function FieldIcon({ kind }: { kind: "email" | "password" }) {
  return kind === "email" ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0 text-lilac"><path d="M3.5 6.5h17v11h-17zM4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0 text-lilac"><rect x="4.5" y="10" width="15" height="11" rx="2" stroke="currentColor" strokeWidth="1.7" /><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
  );
}

function PasswordToggle({ visible, onToggle }: { visible: boolean; onToggle: () => void }) {
  return (
    <button type="button" aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"} aria-pressed={visible} onClick={onToggle} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-lilac hover:text-parchment focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-peach">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5"><path d="M2.5 12s3.2-6 9.5-6 9.5 6 9.5 6-3.2 6-9.5 6-9.5-6-9.5-6Z" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.7" />{visible && <path d="m4 4 16 16" stroke="currentColor" strokeWidth="1.7" />}</svg>
    </button>
  );
}

function NoticeIcon() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="mt-0.5 h-5 w-5 shrink-0"><circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" /><path d="M10 5.5v5m0 3v.1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>;
}

function FormNotice({ error, message }: AuthFormState) {
  if (error) return <p role="alert" className="flex gap-2 rounded-xl border border-danger-soft bg-night-sunken p-3 text-sm text-danger-soft"><NoticeIcon /><span>{error}</span></p>;
  if (message) return <p role="status" className="flex gap-2 rounded-xl border border-violet bg-night-sunken p-3 text-sm text-parchment"><NoticeIcon /><span>{message}</span></p>;
  return null;
}

export function AuthForm({ registering }: { registering: boolean }) {
  const action = registering ? signUp : signIn;
  const [state, formAction] = useActionState<AuthFormState, FormData>(action, {});
  const [passwordVisible, setPasswordVisible] = useState(false);
  const title = registering ? "Crea tu grimorio" : "Bienvenido de nuevo";
  const subtitle = registering ? "Únete para construir, consultar y analizar tus mazos." : "Tu mazo te espera";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,var(--night-raised)_0%,var(--night)_55%,var(--night-sunken)_100%)] px-4 py-8 text-parchment sm:px-8">
      <ArcaneBackdrop />
      <section className="relative my-auto w-full max-w-md rounded-2xl border border-violet bg-night-raised p-6 shadow-[0_24px_90px_rgba(14,9,30,0.5)] sm:p-9">
        <Link href="/" aria-label="ArcaneStack, inicio" className="mx-auto flex w-fit items-center gap-2 text-parchment focus-visible:rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-peach">
          <Image src="/arcanestack-logo.png" alt="" width={608} height={626} priority className="h-12 w-auto object-contain" />
          <span className="font-[family-name:var(--font-cinzel-decorative)] text-lg font-bold tracking-tight sm:text-xl">ArcaneStack</span>
        </Link>
        <h1 className="mt-6 text-center font-serif text-[clamp(2rem,5vw,2.5rem)] font-bold leading-tight text-parchment">{title}</h1>
        <p className="mt-2 text-center text-sm leading-6 text-lilac">{subtitle}</p>
        <form action={formAction} className="mt-7 space-y-5 border-t border-violet pt-6">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-parchment">Correo electrónico</label>
            <div className="flex h-12 items-center gap-3 rounded-xl border border-violet bg-night-sunken px-3 focus-within:ring-2 focus-within:ring-peach focus-within:ring-offset-2 focus-within:ring-offset-night-raised">
              <FieldIcon kind="email" />
              <input id="email" name="email" type="email" autoComplete="email" required placeholder="tu@correo.com" className="h-full min-w-0 flex-1 bg-transparent text-parchment outline-none placeholder:text-lilac" />
            </div>
          </div>
          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-semibold text-parchment">Contraseña</label>
            <div className="flex h-12 items-center gap-3 rounded-xl border border-violet bg-night-sunken px-3 focus-within:ring-2 focus-within:ring-peach focus-within:ring-offset-2 focus-within:ring-offset-night-raised">
              <FieldIcon kind="password" />
              <input id="password" name="password" type={passwordVisible ? "text" : "password"} autoComplete={registering ? "new-password" : "current-password"} minLength={8} required aria-describedby="password-help" placeholder="••••••••" className="h-full min-w-0 flex-1 bg-transparent text-parchment outline-none placeholder:text-lilac" />
              <PasswordToggle visible={passwordVisible} onToggle={() => setPasswordVisible((visible) => !visible)} />
            </div>
            <p id="password-help" className="mt-2 text-xs text-lilac">Mínimo 8 caracteres</p>
          </div>
          <FormNotice error={state.error} message={state.message} />
          <SubmitButton registering={registering} />
        </form>
        <div className="mt-6 border-t border-violet pt-5">
          <p className="text-center text-sm leading-6 text-lilac">
            {registering ? "¿Ya tienes cuenta? " : "¿No tienes cuenta? "}
            <Link className="font-semibold text-parchment underline underline-offset-4 hover:text-peach focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-peach" href={registering ? "/login" : "/register"}>
              {registering ? "Inicia sesión" : "Regístrate"}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
