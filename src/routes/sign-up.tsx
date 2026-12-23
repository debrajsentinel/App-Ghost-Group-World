import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/sign-up")({ component: SignUpPage });

function SignUpPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage("");
    const { data, error } = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: "https://ghost-group-world.pages.dev" } });
    setBusy(false);
    if (error) { setMessage(error.message); return; }
    if (data.session) { await navigate({ to: "/" }); return; }
    setSuccess(true);
  }
  return (
    <section className="min-h-[75vh] bg-[#0b0c0d] px-6 pb-20 pt-36 text-[#e9e7e2]">
      <div className="mx-auto max-w-md border border-white/10 bg-white/[.03] p-8 sm:p-10">
        <p className="text-[11px] uppercase tracking-[.3em] text-[#b7a27d]">Create an account</p>
        <h1 className="mt-4 font-display text-4xl tracking-tight">Join the network.</h1>
        <p className="mt-3 text-sm leading-relaxed text-white/55">Create a basic website account with your email. This does not grant company membership, staff access or administrator privileges; membership requires separate company approval.</p>
        {success ? <div role="status" className="mt-8 border border-[#b7a27d]/30 bg-[#b7a27d]/10 p-4 text-sm leading-relaxed text-[#e2c99c]">Account registration received. Check your inbox for the email confirmation link, then sign in.</div> : (
          <form onSubmit={submit} className="mt-8 space-y-5">
            <label className="block text-sm text-white/75">Email address<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded border border-white/15 bg-black/30 px-4 py-3 text-white outline-none focus:border-[#b7a27d]" /></label>
            <label className="block text-sm text-white/75">Password<input required type="password" minLength={8} autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 w-full rounded border border-white/15 bg-black/30 px-4 py-3 text-white outline-none focus:border-[#b7a27d]" /><span className="mt-1 block text-xs text-white/40">Use at least 8 characters.</span></label>
            {message && <p role="alert" className="text-sm text-red-300">{message}</p>}
            <button disabled={busy} className="w-full rounded-full bg-[#b7a27d] px-5 py-3 text-sm font-semibold text-[#111315] disabled:opacity-60">{busy ? "Creating account…" : "Create Account"}</button>
          </form>
        )}
        <p className="mt-6 text-sm text-white/55">Already registered? <Link to="/sign-in" className="text-[#d8c6a0] underline underline-offset-4">Sign in</Link></p>
      </div>
    </section>
  );
}