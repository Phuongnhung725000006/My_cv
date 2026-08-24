"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { getStoredUser, signIn } from "../lib/auth";

export default function LoginPage() {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [error, setError] = useState("");
  function handleSubmit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); const user = getStoredUser(); if (!user || user.email.toLowerCase() !== email.toLowerCase() || user.password !== password) { setError("Email hoặc mật khẩu chưa chính xác."); return; } signIn(); window.location.href = "/profile"; }
  return <main className="auth-shell"><div className="auth-card login-card"><Link href="/" className="brand"><span className="brand-mark">W</span> Welcome<span>Back</span></Link><div className="auth-heading"><p className="eyebrow">Xin chào</p><h1>Chào mừng trở lại</h1><p className="muted">Đăng nhập vào tài khoản của bạn để tiếp tục.</p></div><form onSubmit={handleSubmit} className="auth-form"><Field label="Email" type="email" value={email} onChange={setEmail} required /><Field label="Mật khẩu" type="password" value={password} onChange={setPassword} required /><div className="form-options"><label className="remember"><input type="checkbox" /> Ghi nhớ đăng nhập</label><button type="button" className="forgot-link">Quên mật khẩu?</button></div>{error && <p className="form-error">{error}</p>}<button className="button button-primary button-full">Đăng nhập <span>→</span></button></form><p className="auth-switch">Chưa có tài khoản? <Link href="/register">Đăng ký ngay</Link></p></div><p className="auth-aside">Đăng nhập nhanh chóng và an toàn.</p></main>;
}
function Field({ label, type, value, onChange, required = false }: { label: string; type: string; value: string; onChange: (value: string) => void; required?: boolean }) { return <label className="field-label">{label}<input type={type} value={value} onChange={event => onChange(event.target.value)} required={required} /></label>; }