"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { getStoredUser, saveUser, signIn, signOut, type UserProfile } from "../lib/auth";
import { supabase } from "../lib/supabase";

const emptyUser: UserProfile = { fullName: "", studentId: "", className: "", email: "", phone: "", bio: "", password: "", avatar: "", role: "admin" };

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile>(emptyUser);
  const [saved, setSaved] = useState(false);
  const [avatarSaved, setAvatarSaved] = useState(false);
  const [ready, setReady] = useState(false);
  const [avatarName, setAvatarName] = useState("");
  const [avatarError, setAvatarError] = useState("");
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [hasSession, setHasSession] = useState(false);

  useEffect(() => {
    void loadProfile();
  }, []);

  async function loadProfile() {
    const { data: authData } = await supabase.auth.getUser();
    if (!authData.user) { setReady(true); return; }
    setHasSession(true);
    signIn();
    const metadata = authData.user.user_metadata as Partial<UserProfile>;
    setUser({ ...emptyUser, ...getStoredUser(), ...metadata, email: authData.user.email || "", role: "admin" });
    setReady(true);
  }

  function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { setAvatarError("Vui lòng chọn một tệp hình ảnh."); return; }
    if (file.size > 2 * 1024 * 1024) { setAvatarError("Ảnh cần có dung lượng tối đa 2 MB."); return; }
    void uploadAvatar(file);
  }

  async function uploadAvatar(file: File) {
    setUploadingAvatar(true);
    setAvatarError("");
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData.user) { setAvatarError("Phiên đăng nhập đã hết hạn."); setUploadingAvatar(false); return; }
    const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const filePath = `${authData.user.id}/avatar-${Date.now()}.${extension}`;
    const { error: uploadError } = await supabase.storage.from("avatars").upload(filePath, file, { upsert: false, contentType: file.type });
    if (uploadError) { setAvatarError(uploadError.message); setUploadingAvatar(false); return; }
    const { data: publicUrl } = supabase.storage.from("avatars").getPublicUrl(filePath);
    setUser(current => ({ ...current, avatar: publicUrl.publicUrl }));
    setAvatarName(file.name);
    setAvatarSaved(false);
    setUploadingAvatar(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { data: authData } = await supabase.auth.getUser();
    if (!authData.user) { setSaved(false); setAvatarError("Phiên đăng nhập đã hết hạn."); return; }
    const { error } = await supabase.from("profiles").upsert({ id: authData.user.id, full_name: user.fullName, student_id: user.studentId, class_name: user.className, email: user.email, phone: user.phone, bio: user.bio, avatar: user.avatar, role: user.role, updated_at: new Date().toISOString() });
    if (error) { setAvatarError(error.message); return; }
    saveUser(user); setSaved(true); window.setTimeout(() => setSaved(false), 2500);
  }

  async function saveAvatar() {
    saveUser(user);
    const { error } = await supabase.auth.updateUser({ data: { avatar: user.avatar } });
    if (error) { setAvatarError(error.message); return; }
    setAvatarSaved(true); window.setTimeout(() => setAvatarSaved(false), 2500);
  }

  if (!ready) return <main className="auth-shell"><div className="loading">Đang tải hồ sơ...</div></main>;
  if (!hasSession) return <main className="auth-shell"><div className="auth-card centered"><p className="eyebrow">Khu vực riêng tư</p><h1>Cần đăng nhập</h1><p className="muted">Đăng nhập để xem và cập nhật hồ sơ của bạn.</p><Link href="/login" className="button button-primary button-full">Đi đến đăng nhập</Link></div></main>;

  return <main className="dashboard-shell">
    <header className="dashboard-header"><button className="menu-button" aria-label="Mở menu">☰</button><Link href="/" className="dashboard-brand"><span className="dashboard-kicker">WORKSPACE</span><strong>QLPL Demo</strong></Link><div className="user-chip"><AvatarPreview user={user} /><span>{user.fullName || "Người dùng"}</span></div></header>
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar"><Link href="/" className="sidebar-link">Trang chủ</Link><Link href="/computers" className="sidebar-link">Quản lý máy tính</Link><Link href="/profile" className="sidebar-link active">Hồ sơ</Link><span className="role-badge">Vai trò: Admin</span><button onClick={() => { signOut(); window.location.href = "/"; }} className="sidebar-logout">Đăng xuất</button></aside>
      <section className="dashboard-main"><form className="dashboard-card" onSubmit={handleSubmit}><h1>Hồ sơ cá nhân</h1>
        <div className="avatar-card"><h2>Ảnh đại diện</h2><div className="avatar-upload"><AvatarPreview user={user} large /><div className="avatar-actions"><label className="button button-primary upload-button">{uploadingAvatar ? "Đang tải..." : "Chọn tệp"}<input type="file" accept="image/*" onChange={handleAvatarChange} disabled={uploadingAvatar} /></label><span className="file-name">{avatarName || (user.avatar ? "Ảnh đại diện đã lưu" : "Không có tệp nào được chọn")}</span><button type="button" className="button button-avatar-save" onClick={saveAvatar} disabled={!user.avatar || uploadingAvatar}>{avatarSaved ? "Đã lưu ảnh" : "Lưu ảnh đại diện"}</button>{avatarError && <span className="form-error">{avatarError}</span>}</div></div></div>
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
