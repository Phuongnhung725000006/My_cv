import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-6 py-12">
      <div className="w-full max-w-xl rounded-2xl bg-white p-8 shadow-lg ring-1 ring-slate-200">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
          Thông tin cá nhân
        </p>

        <h1 className="mb-6 text-3xl font-bold text-slate-900">Bài tập buổi 1</h1>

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
            href="/profile"
            className="inline-flex items-center rounded-full bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Xem trang cấp 2
          </Link>
        </div>
      </div>
    </main>
  );
}
