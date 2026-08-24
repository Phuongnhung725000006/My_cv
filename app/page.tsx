"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { isSignedIn, signOut } from "./lib/auth";

export default function Home() {
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setSignedIn(isSignedIn());
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);
  function handleSignOut() { signOut(); setSignedIn(false); }

  return <main className="site-shell">
    <nav className="topbar"><Link href="/" className="brand"><span className="brand-mark">S</span> Student<span>Hub</span></Link><div className="nav-actions">{signedIn ? <><Link href="/profile" className="nav-link">Hồ sơ</Link><button onClick={handleSignOut} className="button button-quiet">Đăng xuất</button></> : <><Link href="/login" className="nav-link">Đăng nhập</Link><Link href="/register" className="button button-primary">Tạo tài khoản</Link></>}</div></nav>
    <section className="hero"><div className="hero-copy"><p className="eyebrow">Không gian tài khoản</p><h1>Một nơi đơn giản<br /><em>để bắt đầu</em> hôm nay.</h1><p className="hero-text">Đăng nhập để tiếp tục hoặc tạo tài khoản mới trong vài bước nhanh chóng.</p><div className="hero-actions"><Link href={signedIn ? "/profile" : "/register"} className="button button-primary button-large">{signedIn ? "Mở tài khoản" : "Bắt đầu ngay"}<span>→</span></Link>{!signedIn && <Link href="/login" className="text-link">Tôi đã có tài khoản <span>↗</span></Link>}</div></div><div className="hero-panel"><div className="panel-image" aria-hidden="true" /><div className="panel-label">Tài khoản của bạn <span className="status-dot">Sẵn sàng</span></div><div className="feature-icon">✓</div><h2>Mọi thứ trong tầm tay.</h2><p>Trải nghiệm gọn gàng, riêng tư và dễ sử dụng mỗi ngày.</p><div className="feature-list"><div><span>01</span><strong>Đăng nhập nhanh chóng</strong></div><div><span>02</span><strong>Thông tin luôn được cập nhật</strong></div><div><span>03</span><strong>Quản lý dễ dàng</strong></div></div></div></section>
    <footer className="footer"><span>© 2026 StudentHub</span><span>Đơn giản hóa việc quản lý hồ sơ sinh viên</span></footer>
  </main>;
}
