"use client";

import { FormEvent, useState } from "react";
import { insforge } from "@/lib/insforge/client";

const notConfiguredMessage =
  "InsForge no está configurado. Revisa las variables de entorno.";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(
    insforge ? null : notConfiguredMessage,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!insforge) {
      setMessage(notConfiguredMessage);
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    const { error } = await insforge.auth.signInWithPassword({
      email,
      password,
    });

    setIsSubmitting(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Sesión iniciada correctamente.");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 text-zinc-950 dark:bg-black dark:text-zinc-50">
      <form
        className="flex w-full max-w-sm flex-col gap-4"
        onSubmit={handleSubmit}
      >
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">
            Visor DFE
          </p>
          <h1 className="mt-3 text-2xl font-semibold">Iniciar sesión</h1>
        </div>

        <label className="flex flex-col gap-2 text-sm">
          Correo
          <input
            className="h-11 border border-zinc-300 bg-white px-3 text-zinc-950 outline-none focus:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-50"
            disabled={!insforge || isSubmitting}
            onChange={(event) => setEmail(event.target.value)}
            required
            type="email"
            value={email}
          />
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Contraseña
          <input
            className="h-11 border border-zinc-300 bg-white px-3 text-zinc-950 outline-none focus:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-50"
            disabled={!insforge || isSubmitting}
            onChange={(event) => setPassword(event.target.value)}
            required
            type="password"
            value={password}
          />
        </label>

        <button
          className="h-11 bg-zinc-950 px-4 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-zinc-400 dark:bg-zinc-50 dark:text-zinc-950 dark:disabled:bg-zinc-700 dark:disabled:text-zinc-400"
          disabled={!insforge || isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Ingresando..." : "Ingresar"}
        </button>

        {message ? (
          <p className="text-sm text-zinc-600 dark:text-zinc-300">{message}</p>
        ) : null}
      </form>
    </main>
  );
}
