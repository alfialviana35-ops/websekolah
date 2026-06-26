import { useEffect, useState } from 'react';

const stats = [
  { label: 'Siswa', value: '1200+' },
  { label: 'Guru', value: '85' },
  { label: 'Ekstrakurikuler', value: '15' },
  { label: 'Prestasi', value: '300+' }
];

const highlights = [
  'Fasilitas belajar modern dan laboratorium lengkap',
  'Program unggulan STEM, Bahasa, dan Seni',
  'Lingkungan sekolah aman, nyaman, dan suportif'
];

function App() {
  const [schoolInfo, setSchoolInfo] = useState(null);

  useEffect(() => {
    fetch('/api/school')
      .then((res) => res.json())
      .then((data) => setSchoolInfo(data))
      .catch(() => setSchoolInfo({
        name: 'SMA Negeri 1 Cerdas',
        tagline: 'Menjadi sekolah unggul berkarakter global',
        address: 'Jl. Pendidikan No. 10, Bandung',
        phone: '(022) 1234-5678',
        email: 'info@smancerdas.sch.id'
      }));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-slate-100">
      <header className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Sekolah Informasi</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            {schoolInfo?.name || 'SMA Negeri 1 Cerdas'}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-300">
            {schoolInfo?.tagline || 'Menjadi sekolah unggul berkarakter global'}
          </p>
        </div>
        <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/70 px-5 py-4 shadow-xl shadow-cyan-500/10">
          <p className="text-sm text-slate-400">Kontak Kami</p>
          <p className="mt-1 font-semibold">{schoolInfo?.phone || '(022) 1234-5678'}</p>
          <p className="text-sm text-slate-400">{schoolInfo?.email || 'info@smancerdas.sch.id'}</p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
        <section className="grid gap-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-black/20 lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">Membangun generasi cerdas, berakhlak, dan siap bersaing.</h2>
            <p className="mt-4 text-slate-300">
              Kami menghadirkan pendidikan berkualitas dengan pendekatan modern, fasilitas terbaik, dan dukungan tenaga pendidik profesional.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#about" className="rounded-full bg-cyan-500 px-5 py-2.5 font-medium text-slate-950 transition hover:bg-cyan-400">Pelajari Lebih Lanjut</a>
              <a href="#contact" className="rounded-full border border-slate-700 px-5 py-2.5 font-medium transition hover:border-cyan-400 hover:text-cyan-300">Hubungi Sekolah</a>
            </div>
          </div>
          <div className="rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/20 to-blue-500/10 p-5">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Alamat</p>
            <p className="mt-2 text-lg font-semibold">{schoolInfo?.address || 'Jl. Pendidikan No. 10, Bandung'}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {highlights.map((item) => (
                <li key={item} className="flex gap-2"><span className="text-cyan-400">•</span>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg shadow-black/10">
              <p className="text-3xl font-bold text-cyan-400">{stat.value}</p>
              <p className="mt-1 text-slate-400">{stat.label}</p>
            </div>
          ))}
        </section>

        <section id="about" className="mt-8 grid gap-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 lg:grid-cols-2 lg:p-10">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Tentang Kami</p>
            <h3 className="mt-2 text-2xl font-semibold">Sekolah yang memadukan akademik, karakter, dan teknologi.</h3>
            <p className="mt-4 text-slate-300">Kami fokus pada pengembangan potensi siswa melalui pembelajaran interaktif, kegiatan ekstrakurikuler, dan pembinaan karakter yang konsisten.</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5">
            <h4 className="font-semibold">Program Unggulan</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>• Kurikulum nasional yang terintegrasi teknologi</li>
              <li>• Kegiatan ilmiah, olahraga, dan seni</li>
              <li>• Beasiswa dan pendampingan belajar</li>
            </ul>
          </div>
        </section>
      </main>

      <footer id="contact" className="border-t border-slate-800 bg-slate-950/70 py-6 text-center text-sm text-slate-400">
        <p>© 2026 {schoolInfo?.name || 'SMA Negeri 1 Cerdas'}. Semua hak cipta dilindungi.</p>
      </footer>
    </div>
  );
}

export default App;
