"use client";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState("");
  const [error,setError] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setMessage(""); setError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` }
    });
    if (error) {
      const duplicate = /already registered|already exists|user already/i.test(error.message);
      setError(duplicate
        ? "An account with this email address already exists. Please log in instead."
        : error.message);
    } else {
      setMessage("Registration received. Check your email and open the verification link before logging in.");
      setPassword("");
    }
    setBusy(false);
  }

  return <><header className="topbar"><Link className="brand" href="/">Re-<span>Prosociely</span></Link><nav className="nav"><Link href="/">Home</Link><Link href="/login">Log in</Link></nav></header>
    <main className="auth-wrap"><section className="auth-card">
      <h1>Create your account</h1><p className="sub">Join Re-Prosociely. Verify your email to activate your account.</p>
      {message && <div className="notice">{message}</div>}{error && <div className="notice error">{error}</div>}
      <form onSubmit={submit}>
        <label className="field"><span>Email address</span><input type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
        <label className="field"><span>Password</span><input type="password" required minLength={8} autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/></label>
        <button className="btn full" disabled={busy}>{busy ? "Creating account..." : "Create account"}</button>
      </form>
      <p className="auth-foot">Already registered? <Link href="/login">Log in</Link></p>
    </section></main></>;
}
