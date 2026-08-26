"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { getStoredUser, isSignedIn, signOut, type UserProfile } from "../lib/auth";

type Computer = { id: string; room: string; available: boolean };

const computers: Computer[] = [
  { id: "M02", room: "C201", available: false },
  { id: "M01", room: "C201", available: true },
];

export default function ComputersPage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [selectedComputer, setSelectedComputer] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setUser(getStoredUser()));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedComputer || !reason.trim()) return;
    setMessage(`Đã gửi yêu cầu mượn ${selectedComputer}.`);
    setReason("");
  }

  if (!user || !isSignedIn()) {
    return <main className="auth-shell"><div className="auth-card centered"><p className="eyebrow">Khu vực riêng tư</p><h1>Cần đăng nhập</h1><p className="muted">Đăng nhập để quản lý và đăng ký mượn máy.</p><Link href="/login" className="button button-primary button-full">Đi đến đăng nhập</Link></div></main>;
  }

  return <main className="dashboard-shell"><header className="dashboard-header"><button className="menu-button" aria-label="Mở menu">☰</button><Link href="/" className="dashboard-brand"><span className="dashboard-kicker">WORKSPACE</span><strong>QLPL Demo</strong></Link><div className="user-chip"><div className="profile-avatar">{user.fullName.charAt(0).toUpperCase() || "N"}</div><span>{user.fullName || "Người dùng"}</span></div></header><div className="dashboard-layout"><aside className="dashboard-sidebar"><Link href="/" className="sidebar-link">Trang chủ</Link><Link href="/computers" className="sidebar-link active">Quản lý máy tính</Link><Link href="/profile" className="sidebar-link">Hồ sơ</Link><span className="role-badge">Vai trò: Admin</span><button onClick={() => { signOut(); window.location.href = "/"; }} className="sidebar-logout">Đăng xuất</button></aside><section className="computer-main"><div className="computer-intro"><h1>Quản lý máy tính</h1><p>Theo dõi phòng máy, trạng thái đang sử dụng và duyệt yêu cầu mượn.</p></div><div className="computer-columns"><section className="computer-list-panel"><h2>Danh sách máy trong phòng</h2>{computers.map(computer => <article className="computer-row" key={computer.id}><div><strong>{computer.id}</strong><span className={computer.available ? "status available" : "status in-use"}>{computer.available ? "Có sẵn" : "Đang sử dụng"}</span><p>Phòng: {computer.room}</p></div><button type="button" className="computer-action" disabled={!computer.available} onClick={() => setSelectedComputer(computer.id)}>{computer.available ? "Đăng ký mượn" : "Không khả dụng"}</button></article>)}</section><form className="borrow-panel" onSubmit={submitRequest}><h2>Đăng ký mượn máy</h2><label className="field-label">Chọn máy<select value={selectedComputer} onChange={event => setSelectedComputer(event.target.value)} required><option value="">-- Chọn máy --</option>{computers.filter(computer => computer.available).map(computer => <option key={computer.id} value={computer.id}>{computer.id} - Phòng {computer.room}</option>)}</select></label><label className="field-label">Lý do mượn<textarea value={reason} onChange={event => setReason(event.target.value)} placeholder="Ví dụ: cần làm bài tập hoặc demo..." rows={5} required /></label><button className="borrow-submit" type="submit">Gửi yêu cầu mượn</button>{message && <p className="request-message">{message}</p>}</form></div></section></div></main>;
}
