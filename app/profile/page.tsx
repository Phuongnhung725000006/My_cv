"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { getStoredUser, isSignedIn, saveUser, signOut, type UserProfile } from "../lib/auth";

const emptyUser: UserProfile = { fullName: "", studentId: "", className: "", email: "", phone: "", bio: "", password: "", avatar: "", role: "admin" };

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile>(emptyUser);
  const [saved, setSaved] = useState(false);
  const [avatarSaved, setAvatarSaved] = useState(false);
  const [ready, setReady] = useState(false);
  const [avatarName, setAvatarName] = useState("");
  const [avatarError, setAvatarError] = useState("");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setUser({ ...emptyUser, ...getStoredUser(), role: "admin" });
      setReady(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { setAvatarError("Vui lòng chọn một tệp hình ảnh."); return; }
    if (file.size > 2 * 1024 * 1024) { setAvatarError("Ảnh cần có dung lượng tối đa 2 MB."); return; }
    const reader = new FileReader();
    reader.onload = () => { setUser(current => ({ ...current, avatar: String(reader.result) })); setAvatarName(file.name); setAvatarError(""); setAvatarSaved(false); };
    reader.readAsDataURL(file);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); saveUser(user); setSaved(true); window.setTimeout(() => setSaved(false), 2500);
  }

  function saveAvatar() {
    saveUser(user); setAvatarSaved(true); window.setTimeout(() => setAvatarSaved(false), 2500);
  }

  if (!ready) return <main className="auth-shell"><div className="loading">Đang tải hồ sơ...</div></main>;
  if (!isSignedIn()) return <main className="auth-shell"><div className="auth-card centered"><p className="eyebrow">Khu vực riêng tư</p><h1>Cần đăng nhập</h1><p className="muted">Đăng nhập để xem và cập nhật hồ sơ của bạn.</p><Link href="/login" className="button button-primary button-full">Đi đến đăng nhập</Link></div></main>;

  return <main className="dashboard-shell">
    <header className="dashboard-header"><button className="menu-button" aria-label="Mở menu">☰</button><Link href="/" className="dashboard-brand"><span className="dashboard-kicker">WORKSPACE</span><strong>QLPL Demo</strong></Link><div className="user-chip"><AvatarPreview user={user} /><span>{user.fullName || "Người dùng"}</span></div></header>
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar"><Link href="/" className="sidebar-link">Trang chủ</Link><Link href="/computers" className="sidebar-link">Quản lý máy tính</Link><Link href="/profile" className="sidebar-link active">Hồ sơ</Link><span className="role-badge">Vai trò: Admin</span><button onClick={() => { signOut(); window.location.href = "/"; }} className="sidebar-logout">Đăng xuất</button></aside>
      <section className="dashboard-main"><form className="dashboard-card" onSubmit={handleSubmit}><h1>Hồ sơ cá nhân</h1>
        <div className="avatar-card"><h2>Ảnh đại diện</h2><div className="avatar-upload"><AvatarPreview user={user} large /><div className="avatar-actions"><label className="button button-primary upload-button">Chọn tệp<input type="file" accept="image/*" onChange={handleAvatarChange} /></label><span className="file-name">{avatarName || (user.avatar ? "Ảnh đại diện đã lưu" : "Không có tệp nào được chọn")}</span><button type="button" className="button button-avatar-save" onClick={saveAvatar} disabled={!user.avatar}>{avatarSaved ? "Đã lưu ảnh" : "Lưu ảnh đại diện"}</button>{avatarError && <span className="form-error">{avatarError}</span>}</div></div></div>
        <div className="dashboard-fields"><Field label="Họ và tên" value={user.fullName} onChange={value => setUser({ ...user, fullName: value })} required /><Field label="MSSV" value={user.studentId} onChange={value => setUser({ ...user, studentId: value })} required /><Field label="Lớp" value={user.className} onChange={value => setUser({ ...user, className: value })} required /><Field label="Giới tính" value="Nam" onChange={() => {}} /><Field label="Số điện thoại" value={user.phone} onChange={value => setUser({ ...user, phone: value })} type="tel" /><Field label="Email" value={user.email} onChange={value => setUser({ ...user, email: value })} type="email" required /></div>
        <div className="form-footer"><span className={saved ? "save-message visible" : "save-message"}>{saved ? "✓ Đã lưu thay đổi" : ""}</span><button type="submit" className="button button-primary">Lưu thông tin</button></div>
      </form></section>
    </div>
  </main>;
}

function AvatarPreview({ user, large = false }: { user: UserProfile; large?: boolean }) {
  return <div className={large ? "profile-avatar profile-avatar-large" : "profile-avatar"}>{user.avatar ? <img src={user.avatar} alt="Ảnh đại diện" /> : user.fullName.charAt(0).toUpperCase() || "N"}</div>;
}

function Field({ label, value, onChange, type = "text", required = false }: { label: string; value: string; onChange: (value: string) => void; type?: string; required?: boolean }) {
  return <label className="field-label">{label}<input type={type} value={value} onChange={event => onChange(event.target.value)} required={required} /></label>;
}
