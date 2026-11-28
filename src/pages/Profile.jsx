import { useState } from 'react'
import PageHeader from '../components/PageHeader'

const techStack = ['React', 'Vite', 'React Router', 'Tailwind CSS', 'PWA', 'Express.js', 'Supabase']

// Judul Tugas Akhir yang tampil pada dialog identitas di halaman Profile.
const THESIS_TITLE = 'PustakaKu: Katalog Buku Mini Berbasis Progressive Web App'

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-4 py-2 text-sm">
      <dt className="text-slate-500">{label}</dt>
      <dd className="text-right font-medium text-slate-800">{value}</dd>
    </div>
  )
}

export default function Profile() {
  const [showIdentity, setShowIdentity] = useState(false)

  return (
    <div>
      <PageHeader title="Profile" subtitle="Tentang aplikasi dan pembuat" />

      <div className="space-y-4 px-4 py-4">
        <section className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-xl font-bold text-white">
              P
            </div>
            <div>
              <h2 className="font-bold text-slate-900">PustakaKu</h2>
              <p className="text-xs text-slate-500">Katalog Buku Mini</p>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Aplikasi katalog buku sederhana untuk melihat daftar buku beserta kategorinya. Data diambil dari
            REST API buatan sendiri (Praktikum PPB Modul 1) dan aplikasi ini bisa dipasang di layar utama
            sebagai Progressive Web App.
          </p>
          <dl className="mt-3 divide-y divide-slate-100">
            <Row label="Versi" value="1.0.0" />
            <Row label="Platform" value="Progressive Web App" />
            <Row label="Sumber data" value="API Modul 1" />
          </dl>
        </section>

        <section className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
          <h2 className="font-bold text-slate-900">Teknologi</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span key={tech} className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
          <h2 className="font-bold text-slate-900">Pembuat</h2>
          <dl className="mt-1 divide-y divide-slate-100">
            <Row label="Nama" value="Dafa Briangga Agdyananta" />
            <Row label="NIM" value="21120124140112" />
            <Row label="Program studi" value="Teknik Komputer" />
            <Row label="Universitas" value="Universitas Diponegoro" />
            <Row label="Praktikum" value="PPB 2026" />
          </dl>
          <a
            href="https://github.com/Bringg07"
            target="_blank"
            rel="noreferrer"
            className="mt-3 block rounded-lg bg-slate-900 py-2.5 text-center text-sm font-medium text-white hover:bg-slate-700"
          >
            github.com/Bringg07
          </a>
          <button
            type="button"
            onClick={() => setShowIdentity(true)}
            className="mt-2 w-full rounded-lg border border-indigo-200 bg-indigo-50 py-2.5 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-100"
          >
            Lihat Identitas & Judul Tugas Akhir
          </button>
        </section>
      </div>

      {showIdentity && (
        <div
          className="fixed inset-0 z-30 flex items-center justify-center bg-slate-900/60 px-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="identity-dialog-title"
          onClick={() => setShowIdentity(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-slate-100 bg-white p-5 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="identity-dialog-title" className="text-lg font-bold text-slate-900">
                  Identitas Mahasiswa
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">Tugas Akhir Praktikum PPB 2026</p>
              </div>
              <button
                type="button"
                onClick={() => setShowIdentity(false)}
                aria-label="Tutup dialog"
                className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>

            <dl className="mt-4 divide-y divide-slate-100">
              <Row label="Nama" value="Dafa Briangga Agdyananta" />
              <Row label="NIM" value="21120124140112" />
              <Row label="Judul Tugas Akhir" value={THESIS_TITLE} />
            </dl>

            <button
              type="button"
              onClick={() => setShowIdentity(false)}
              className="mt-4 w-full rounded-lg bg-slate-900 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
