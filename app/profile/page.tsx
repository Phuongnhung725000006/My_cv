import Link from "next/link";

export default function ProfilePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12">
      <div className="w-full max-w-xl rounded-2xl bg-white p-8 shadow-lg ring-1 ring-slate-200">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
          Trang cấp 2
        </p>

        <h1 className="mb-6 text-3xl font-bold text-slate-900">Thông tin của tôi</h1>

        <div className="space-y-4 text-lg text-slate-700">
          <p>
            <span className="font-semibold text-slate-900">Họ tên:</span> Nguyễn Phương Nhung
          </p>
          <p>
            <span className="font-semibold text-slate-900">MSSV:</span> 725000006
          </p>
          <p>
            <span className="font-semibold text-slate-900">Lớp:</span> 25CT712
          </p>
        </div>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Quay lại trang chủ
          </Link>
        </div>
      </div>
    </main>
  );
}
