"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { getStoredUser, isSignedIn, signOut, type UserProfile } from "../lib/auth";

type Computer = { id: string; room: string; available: boolean };
type BorrowRequest = { id: number; computer: string; requester: string; reason: string; status: "Đã duyệt" | "Chờ duyệt" };

const initialComputers: Computer[] = [
  { id: "M02", room: "C201", available: false },
  { id: "M01", room: "C201", available: true },
];

export default function ComputersPage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [computers, setComputers] = useState(initialComputers);
  const [requests, setRequests] = useState<BorrowRequest[]>([]);
  const [selectedComputer, setSelectedComputer] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [computerForm, setComputerForm] = useState({ id: "", room: "", available: true });

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setUser(getStoredUser()));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function openAddForm() {
    setEditingId(null);
    setComputerForm({ id: "", room: "", available: true });
    setShowEditor(true);
  }

  function openEditForm(computer: Computer) {
    setEditingId(computer.id);
    setComputerForm(computer);
    setShowEditor(true);
  }

  function saveComputer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const id = computerForm.id.trim().toUpperCase();
    const room = computerForm.room.trim().toUpperCase();
    if (!id || !room) return;
    if (editingId) {
      setComputers(current => current.map(computer => computer.id === editingId ? { id, room, available: computerForm.available } : computer));
    } else if (!computers.some(computer => computer.id === id)) {
      setComputers(current => [...current, { id, room, available: computerForm.available }]);
    }
    setShowEditor(false);
  }

  function deleteComputer(id: string) {
    if (window.confirm(`Xóa máy ${id}?`)) setComputers(current => current.filter(computer => computer.id !== id));
  }

  function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedComputer || !reason.trim()) return;
    setRequests(current => [{ id: Date.now(), computer: selectedComputer, requester: user?.fullName || "Người dùng", reason: reason.trim(), status: "Chờ duyệt" }, ...current]);
    setMessage(`Đã gửi yêu cầu mượn ${selectedComputer}.`);
    setSelectedComputer("");
    setReason("");
  }

  if (!user || !isSignedIn()) {
    return <main className="auth-shell"><div className="auth-card centered"><p className="eyebrow">Khu vực riêng tư</p><h1>Cần đăng nhập</h1><p className="muted">Đăng nhập để quản lý và đăng ký mượn máy.</p><Link href="/login" className="button button-primary button-full">Đi đến đăng nhập</Link></div></main>;
  }

  return <main className="dashboard-shell">
    <header className="dashboard-header"><button className="menu-button" aria-label="Mở menu">☰</button><Link href="/" className="dashboard-brand"><span className="dashboard-kicker">WORKSPACE</span><strong>QLPL Demo</strong></Link><div className="user-chip"><div className="profile-avatar">{user.fullName.charAt(0).toUpperCase() || "N"}</div><span>{user.fullName || "Người dùng"}</span></div></header>
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar"><Link href="/" className="sidebar-link">Trang chủ</Link><Link href="/computers" className="sidebar-link active">Quản lý máy tính</Link><Link href="/profile" className="sidebar-link">Hồ sơ</Link><span className="role-badge">Vai trò: Admin</span><button onClick={() => { signOut(); window.location.href = "/"; }} className="sidebar-logout">Đăng xuất</button></aside>
      <section className="computer-main">
        <div className="computer-intro"><div><h1>Quản lý máy tính</h1><p>Theo dõi phòng máy, trạng thái đang sử dụng và duyệt yêu cầu mượn.</p></div><button type="button" className="add-computer-button" onClick={openAddForm} aria-label="Thêm máy tính">+</button></div>
        {showEditor && <form className="computer-editor" onSubmit={saveComputer}><h2>{editingId ? "Sửa máy tính" : "Thêm máy tính"}</h2><div className="editor-fields"><label className="field-label">Mã máy<input value={computerForm.id} onChange={event => setComputerForm({ ...computerForm, id: event.target.value })} disabled={Boolean(editingId)} required /></label><label className="field-label">Phòng<input value={computerForm.room} onChange={event => setComputerForm({ ...computerForm, room: event.target.value })} required /></label><label className="editor-check"><input type="checkbox" checked={computerForm.available} onChange={event => setComputerForm({ ...computerForm, available: event.target.checked })} /> Có sẵn</label></div><div className="editor-actions"><button type="button" className="button button-quiet" onClick={() => setShowEditor(false)}>Hủy</button><button className="button button-primary">{editingId ? "Lưu thay đổi" : "Thêm máy"}</button></div></form>}
        <div className="computer-columns"><section className="computer-list-panel"><h2>Danh sách máy trong phòng</h2>{computers.map(computer => <article className="computer-row" key={computer.id}><div><strong>{computer.id}</strong><span className={computer.available ? "status available" : "status in-use"}>{computer.available ? "Có sẵn" : "Đang sử dụng"}</span><p>Phòng: {computer.room}</p></div><div className="computer-row-actions"><button type="button" className="computer-action secondary" onClick={() => openEditForm(computer)}>Sửa</button><button type="button" className="computer-action danger" onClick={() => deleteComputer(computer.id)}>Xóa</button></div></article>)}</section><form className="borrow-panel" onSubmit={submitRequest}><h2>Đăng ký mượn máy</h2><label className="field-label">Chọn máy<select value={selectedComputer} onChange={event => setSelectedComputer(event.target.value)} required><option value="">-- Chọn máy --</option>{computers.filter(computer => computer.available).map(computer => <option key={computer.id} value={computer.id}>{computer.id} - Phòng {computer.room}</option>)}</select></label><label className="field-label">Lý do mượn<textarea value={reason} onChange={event => setReason(event.target.value)} placeholder="Ví dụ: cần làm bài tập hoặc demo..." rows={5} required /></label><button className="borrow-submit" type="submit">Gửi yêu cầu mượn</button>{message && <p className="request-message">{message}</p>}</form></div>
        <section className="requests-panel"><h2>Yêu cầu mượn máy</h2>{requests.length === 0 ? <p className="muted">Chưa có yêu cầu nào.</p> : <div className="requests-list">{requests.map(request => <article className="request-row" key={request.id}><div><strong>{request.computer}</strong><span>{request.requester}</span><small>{request.reason}</small></div><span className="status in-use">{request.status}</span></article>)}</div>}</section>
      </section>
    </div>
  </main>;
}
