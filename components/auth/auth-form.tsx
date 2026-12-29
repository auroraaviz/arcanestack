"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { signIn, signUp, type AuthFormState } from "@/lib/supabase/auth-actions";

function SubmitButton({ registering }: { registering: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button className="min-h-12 w-full rounded-sm bg-peach px-4 py-3 font-semibold text-night transition-colors hover:bg-parchment focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lilac disabled:cursor-wait disabled:opacity-60" disabled={pending}>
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
  const label = visible ? "Ocultar contraseña" : "Mostrar contraseña";
  return <button type="button" aria-label={label} aria-pressed={visible} onClick={onToggle} className="rounded-sm px-1 text-xs font-semibold text-lilac underline underline-offset-4 hover:text-parchment focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac">{visible ? "Ocultar" : "Mostrar"}</button>;
}

function FormNotice({ error, message }: AuthFormState) {
  if (error) return <p role="alert" className="flex gap-2 border border-[#E6A7B4] bg-[#48263F] p-3 text-sm text-parchment"><svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="mt-0.5 h-5 w-5 shrink-0"><circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" /><path d="M10 5.5v5m0 3v.1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg><span>{error}</span></p>;
  if (message) return <p role="status" className="border border-lilac p-3 text-sm text-parchment">{message}</p>;
  return null;
}

export function AuthForm({ registering }: { registering: boolean }) {
  const action = registering ? signUp : signIn;
  const [state, formAction] = useActionState<AuthFormState, FormData>(action, {});
  const [passwordVisible, setPasswordVisible] = useState(false);
  const title = registering ? "Crea tu grimorio" : "Bienvenido de nuevo";

  return (
    <main className="fixed inset-0 z-50 flex min-h-screen items-center justify-center overflow-y-auto bg-[radial-gradient(ellipse_at_top,#49366F_0%,#2C2153_48%,#21183F_100%)] px-4 py-8 text-parchment sm:px-8">
      <ArcaneBackdrop />
      <section className="relative my-auto w-full max-w-md rounded-sm border-2 border-violet bg-night/95 p-6 shadow-[0_24px_90px_rgba(14,9,30,0.5)] sm:p-9">
        <Link href="/" className="mx-auto flex w-fit items-center gap-2 text-parchment focus-visible:rounded-sm">
          <Image src="/arcanestack-logo.png" alt="" width={608} height={626} priority className="h-12 w-auto object-contain" />
          <span className="font-[family-name:var(--font-cinzel-decorative)] text-lg font-bold tracking-tight sm:text-xl">ArcaneStack</span>
        </Link>
        <h1 className="mt-6 text-center font-serif text-4xl font-semibold leading-tight text-parchment sm:text-5xl">{title}</h1>
        <p className="mt-1 text-center text-sm leading-6 text-lilac">Organiza tus mazos y vuelve a la partida.</p>
        <form action={formAction} className="mt-7 space-y-5 border-t border-violet pt-6">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-parchment">Correo electrónico</label>
            <div className="flex min-h-12 items-center gap-3 rounded-sm border border-violet bg-[#21183F] px-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-lilac">
              <FieldIcon kind="email" />
              <input id="email" name="email" type="email" autoComplete="email" required placeholder="tu@correo.com" className="min-w-0 flex-1 bg-transparent py-3 text-parchment outline-none placeholder:text-lilac" />
            </div>
          </div>
          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-semibold text-parchment">Contraseña <span className="font-normal text-lilac">(mínimo 8 caracteres)</span></label>
            <div className="flex min-h-12 items-center gap-3 rounded-sm border border-violet bg-[#21183F] px-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-lilac">
              <FieldIcon kind="password" />
              <input id="password" name="password" type={passwordVisible ? "text" : "password"} autoComplete={registering ? "new-password" : "current-password"} minLength={8} required placeholder="••••••••" className="min-w-0 flex-1 bg-transparent py-3 text-parchment outline-none placeholder:text-lilac" />
              <PasswordToggle visible={passwordVisible} onToggle={() => setPasswordVisible((visible) => !visible)} />
            </div>
          </div>
          <FormNotice error={state.error} message={state.message} />
          <SubmitButton registering={registering} />
        </form>
        <p className="mt-6 text-center text-sm leading-6 text-lilac">
          {registering ? "¿Ya tienes cuenta? " : "¿No tienes cuenta? "}
          <Link className="font-semibold text-parchment underline underline-offset-4 hover:text-peach focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac" href={registering ? "/login" : "/register"}>
            {registering ? "Inicia sesión" : "Regístrate gratis"}
          </Link>
        </p>
      </section>
    </main>
  );
}
