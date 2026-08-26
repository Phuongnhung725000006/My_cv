"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getStoredUser, isSignedIn, signOut, type UserProfile } from "./lib/auth";

export default function Home() {
  const [signedIn, setSignedIn] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setSignedIn(isSignedIn());
      setUser(getStoredUser());
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);
  function handleSignOut() { signOut(); setSignedIn(false); }

  if (signedIn) return <DashboardHome user={user} onSignOut={() => { signOut(); setSignedIn(false); }} />;

  return <main className="site-shell">
    <nav className="topbar"><Link href="/" className="brand"><span className="brand-mark">S</span> Student<span>Hub</span></Link><div className="nav-actions">{signedIn ? <><Link href="/profile" className="nav-link">Hồ sơ</Link><button onClick={handleSignOut} className="button button-quiet">Đăng xuất</button></> : <><Link href="/login" className="nav-link">Đăng nhập</Link><Link href="/register" className="button button-primary">Tạo tài khoản</Link></>}</div></nav>
    <section className="hero"><div className="hero-copy"><p className="eyebrow">Không gian tài khoản</p><h1>Một nơi đơn giản<br /><em>để bắt đầu</em> hôm nay.</h1><p className="hero-text">Đăng nhập để tiếp tục hoặc tạo tài khoản mới trong vài bước nhanh chóng.</p><div className="hero-actions"><Link href={signedIn ? "/profile" : "/register"} className="button button-primary button-large">{signedIn ? "Mở tài khoản" : "Bắt đầu ngay"}<span>→</span></Link>{!signedIn && <Link href="/login" className="text-link">Tôi đã có tài khoản <span>↗</span></Link>}</div></div><div className="hero-panel"><div className="panel-image" aria-hidden="true" /><div className="panel-label">Tài khoản của bạn <span className="status-dot">Sẵn sàng</span></div><div className="feature-icon">✓</div><h2>Mọi thứ trong tầm tay.</h2><p>Trải nghiệm gọn gàng, riêng tư và dễ sử dụng mỗi ngày.</p><div className="feature-list"><div><span>01</span><strong>Đăng nhập nhanh chóng</strong></div><div><span>02</span><strong>Thông tin luôn được cập nhật</strong></div><div><span>03</span><strong>Quản lý dễ dàng</strong></div></div></div></section>
    <footer className="footer"><span>© 2026 StudentHub</span><span>Đơn giản hóa việc quản lý hồ sơ sinh viên</span></footer>
  </main>;
}

function DashboardHome({ user, onSignOut }: { user: UserProfile | null; onSignOut: () => void }) {
  return <main className="dashboard-shell"><header className="dashboard-header"><button className="menu-button" aria-label="Mở menu">☰</button><Link href="/" className="dashboard-brand"><span className="dashboard-kicker">WORKSPACE</span><strong>QLPL Demo</strong></Link><div className="user-chip"><div className="profile-avatar">{user?.avatar ? <img src={user.avatar} alt="Ảnh đại diện" /> : user?.fullName?.charAt(0).toUpperCase() || "N"}</div><span>{user?.fullName || "Người dùng"}</span></div></header><div className="dashboard-layout"><aside className="dashboard-sidebar"><Link href="/" className="sidebar-link active">Trang chủ</Link><Link href="/computers" className="sidebar-link">Quản lý máy tính</Link><Link href="/profile" className="sidebar-link">Hồ sơ</Link><span className="role-badge">Vai trò: Admin</span><button onClick={onSignOut} className="sidebar-logout">Đăng xuất</button></aside><section className="dashboard-main"><div className="dashboard-overview"><div className="dashboard-title"><h1>Dashboard</h1><p>Tổng quan hệ thống phòng máy và người dùng</p></div><div className="stats-grid"><StatCard label="Người dùng" value="1" note="Tổng số tài khoản đăng ký" icon="♟" tone="blue" /><StatCard label="Máy tính" value="2" note="Tổng số máy hiện có" icon="▣" tone="purple" /><StatCard label="Máy đang dùng" value="1" note="Máy đang được sử dụng" icon="▣" tone="yellow" /><StatCard label="Tổng thời gian" value="0.0h" note="Tổng thời gian đã sử dụng" icon="◷" tone="green" /></div><div className="dashboard-panels"><section className="status-panel"><h2>Máy theo trạng thái</h2><ProgressRow label="Có sẵn" value="1 máy" percent="50%" /><ProgressRow label="Đang sử dụng" value="1 máy" percent="50%" /><ProgressRow label="Bảo trì" value="0 máy" percent="0%" /></section><section className="usage-panel"><h2>Thời gian sử dụng theo máy</h2><div className="empty-chart"><span>Chưa có dữ liệu sử dụng</span></div></section></div></div></section></div></main>;
}

function StatCard({ label, value, note, icon, tone }: { label: string; value: string; note: string; icon: string; tone: string }) {
  return <article className="stat-card"><div><span>{label}</span><strong>{value}</strong><small>{note}</small></div><b className={`stat-icon ${tone}`}>{icon}</b></article>;
}

function ProgressRow({ label, value, percent }: { label: string; value: string; percent: string }) {
  return <div className="progress-row"><div><span>{label}</span><small>{value}</small></div><div className="progress-track"><i style={{ width: percent }} /></div></div>;
}
