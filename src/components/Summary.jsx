function Summary({ data, onBack }) {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-[900px] overflow-hidden rounded-2xl bg-white shadow-xl">
        <header className="bg-gradient-to-r from-purple-700 to-indigo-600 px-10 py-10">
          <h1 className="text-5xl font-bold text-white">
            🎉 Survey Summary
          </h1>
        </header>

        <div className="space-y-8 px-10 py-10">
          <div>
            <h2 className="mb-2 text-xl font-bold text-slate-900">ชื่อ</h2>
            <p className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-lg text-slate-700">
              {data.name}
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-xl font-bold text-slate-900">อีเมล</h2>
            <p className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-lg text-slate-700">
              {data.email}
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-xl font-bold text-slate-900">
              ภาพยนตร์ที่เลือก
            </h2>
            <p className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-lg text-slate-700">
              {data.selectedMovie}
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-xl font-bold text-slate-900">
              ความคิดเห็น
            </h2>

            <p className="min-h-[120px] rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-lg text-slate-700">
              {data.comment ? data.comment : "-"}
            </p>
          </div>
        </div>

        <footer className="flex justify-end border-t border-slate-200 px-10 py-6">
          <button
            type="button"
            onClick={onBack}
            className="rounded-xl bg-gradient-to-r from-purple-700 to-indigo-600 px-8 py-3 text-lg font-semibold text-white transition hover:opacity-90"
          >
            ทำแบบสำรวจใหม่
          </button>
        </footer>
      </div>
    </main>
  );
}

export default Summary;