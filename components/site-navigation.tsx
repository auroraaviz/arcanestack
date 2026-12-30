"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { signOut } from "@/lib/supabase/auth-actions";
import { createClient } from "@/lib/supabase/client";

export default function SiteNavigation() {
  const [hasSession, setHasSession] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;

    try {
      const supabase = createClient();
      void supabase.auth.getSession().then(({ data }) => {
        if (active) setHasSession(Boolean(data.session));
      });
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        setHasSession(Boolean(session));
      });

      return () => {
        active = false;
        data.subscription.unsubscribe();
      };
    } catch {
      return () => {
        active = false;
      };
    }
  }, []);

  if (hasSession === null) {
    return <div aria-hidden="true" className="min-h-11 min-w-16" />;
  }

  if (hasSession) {
    return (
      <div className="flex items-center gap-2 sm:gap-4">
        <Link href="/dashboard" className="inline-flex min-h-11 items-center rounded-md px-2 text-sm font-semibold text-parchment underline-offset-4 hover:underline sm:px-3 sm:text-base">
          Mis mazos
        </Link>
        <form action={signOut}>
          <button type="submit" className="inline-flex min-h-11 items-center border-l border-lilac px-2 text-sm font-semibold text-parchment underline-offset-4 hover:text-peach hover:underline sm:px-4 sm:text-base">
            Cerrar sesi&#243;n
          </button>
        </form>
      </div>
    );
  }

  return (
    <Link href="/login" className="inline-flex min-h-11 items-center justify-center rounded-md border border-lilac px-3 text-sm font-semibold text-parchment transition-colors hover:bg-lilac/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac sm:px-4 sm:text-base">
      Entrar
    </Link>
  );
}
