import { useEffect, useRef, useState } from "react";

/* ============================================================
   EDIT DI SINI SAJA — semua teks & foto web ada di CONFIG ini.

   CARA GANTI FOTO:
   1. Taruh foto di folder: public/img/
   2. Samakan nama file dengan daftar di bawah (lihat juga public/img/BACA-DULU.txt).
   3. Kalau format foto .png/.jpeg, ganti juga nama filenya di src yang sesuai.
   ============================================================ */
const CONFIG = {
  churchName: "Gereja Lahai Roi",
  place: "Cijantung",
  year: "2026",
  team: "[Kelompok 2 / 15.3D.01 / Universitas Bina Sarana Informatika]",

  hero: {
    eyebrow: "Pengabdian kepada masyarakat",
    title: "Merawat Rumah Doa dengan Sepenuh Hati",
    text: "Mahasiswa Universitas Bina Sarana Informatika bersama pengurus gereja bergotong royong membersihkan bangku jemaat dan lantai ruang ibadah agar jemaat dapat beribadah dengan tenang dan nyaman.",
    src: "/img/hero.jpg",
    alt: "Foto bersama kegiatan gotong royong kebersihan gereja",
  },

  stories: [
    {
      label: "Cerita kegiatan",
      title: "Bergerak Bersama, Merawat Rumah Doa",
      text: `Sejumlah mahasiswa berjaket almamater biru membersihkan bangku jemaat di balkon lantai atas Gereja Lahai Roi, Cijantung. Bangku dibersihkan satu per satu, mulai dari sandaran sampai bagian sela yang kerap menyimpan debu.

Di lantai bawah, rekan-rekan mereka merapikan area di sekitar altar. Kegiatan pengabdian kepada masyarakat ini dilakukan bersama pengurus gereja agar jemaat dapat beribadah dengan nyaman.`,
      src: "/img/cerita-baru.jpeg",
      alt: "Mahasiswa membersihkan bangku jemaat di ruang ibadah",
    },
  ],

  gallery: [
    {
      title: "Debu di Lantai Atas Dibersihkan Satu per Satu",
      caption: "Peserta membersihkan debu pada bangku jemaat di lantai atas ruang ibadah.",
      src: "/img/cerita.jpg",
      alt: "Peserta membersihkan debu pada bangku jemaat di lantai atas ruang ibadah",
    },
    {
      title: "Merapikan Bangku di Sisi Pintu",
      caption: "Peserta merapikan bangku jemaat di sisi pintu ruang ibadah.",
      src: "/img/galeri-2.jpg",
      imgClass: "object-[center_25%]",
      alt: "Mahasiswa merapikan bangku jemaat di sisi pintu ruang ibadah",
    },
    {
      title: "Bangku Kayu Dilap Sampai Bersih",
      caption: "Bangku kayu jemaat dilap sampai bersih.",
      src: "/img/tahap-2.jpeg",
      alt: "Bangku kayu jemaat dilap sampai bersih",
    },
    {
      title: "Lantai Dipel Sampai Mengilap",
      caption: "Lantai keramik ruang ibadah dipel sampai mengilap.",
      src: "/img/galeri-4.jpg",
      alt: "Mahasiswa mengepel lantai keramik ruang ibadah sampai mengilap",
    },
    {
      title: "Tempat Duduk Lansia Ikut Dirawat",
      caption: "Bangku prioritas lansia ikut dibersihkan dan dirawat.",
      src: "/img/galeri-5.jpg",
      alt: "Mahasiswa merawat bangku prioritas lansia",
    },
    {
      title: "Sampai ke Bagian yang Tersembunyi",
      caption: "Peserta membersihkan bagian bangku hingga ke sela yang tersembunyi.",
      src: "/img/galeri-6.jpg",
      alt: "Mahasiswa membersihkan bagian bangku hingga ke sela tersembunyi",
    },
  ],

  steps: [
    {
      title: "Kebersamaan Kelompok",
      text: "Mahasiswa berkumpul dan berfoto bersama dengan almamater di depan altar sebelum kegiatan gotong royong dimulai.",
      src: "/img/galeri-1.jpg",
      alt: "Enam mahasiswa berjaket almamater biru berfoto bersama di depan altar sebelum kegiatan gotong royong dimulai",
    },
    {
      title: "Berbagi Perlengkapan Kebersihan",
      text: "Mahasiswa menyerahkan alat kebersihan dan sabun kepada pihak gereja sebagai bentuk kepedulian, agar perawatan ruang ibadah dapat terus berjalan.",
      src: "/img/proses-2.jpeg",
      imgClass: "object-[center_75%]",
      alt: "Mahasiswa menyerahkan alat kebersihan dan sabun kepada pihak gereja",
    },
  ],

  result: {
    title: "Ruang Ibadah yang Bersih, Kepedulian yang Terus Tumbuh",
    src: "/img/galeri-3.jpg",
    alt: "Ruang ibadah gereja dengan deretan bangku jemaat yang sudah bersih dan rapi",
    benefits: [
      { title: "Ibadah Lebih Nyaman", text: "Bangku dan lantai yang bersih membuat jemaat beribadah dengan lebih tenang." },
      { title: "Ruang Ibadah Terawat", text: "Debu pada bangku kayu dan area balkon dibersihkan sehingga perabot ibadah lebih terjaga." },
      { title: "Kebersamaan yang Erat", text: "Mahasiswa dan pengurus gereja bekerja bersama, mempererat hubungan dan semangat saling melayani." },
    ],
  },
};

const NAV = [
  ["Cerita", "#cerita"],
  ["Dokumentasi", "#dokumentasi"],
  ["Proses", "#proses"],
  ["Hasil", "#hasil"],
];

const serif = "font-['Times_New_Roman',Times,serif]";
const sans = "font-['Times_New_Roman',Times,serif]";

function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return [ref, shown];
}

function Reveal({ children, className = "" }) {
  const [ref, shown] = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 motion-reduce:transition-none ${
        shown
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-5 motion-reduce:opacity-100 motion-reduce:translate-y-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function Photo({ src, alt, className = "" }) {
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    setBroken(false);
  }, [src]);

  if (!src || broken) {
    return (
      <div
        role="img"
        aria-label={`Placeholder: ${alt || "foto kegiatan"}`}
        className={`flex flex-col items-center justify-center gap-2 bg-[#EAE4D7] px-4 py-8 text-center ${sans} ${className}`}
      >
        <span className="text-sm font-semibold text-[#526259]">Ganti dengan foto kegiatan</span>
        {src ? <span className="text-xs text-[#6B7A72]">Taruh file: public{src}</span> : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setBroken(true)}
      className={`object-cover ${className}`}
    />
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);
  const lastFocus = useRef(null);
  const closeBtn = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openPhoto = (index, el) => {
    lastFocus.current = el;
    setActive(index);
  };

  const closePhoto = () => {
    setActive(null);
    lastFocus.current?.focus();
  };

  useEffect(() => {
    if (active === null) return;
    closeBtn.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") closePhoto();
      if (e.key === "ArrowRight") setActive((i) => (i + 1) % CONFIG.gallery.length);
      if (e.key === "ArrowLeft") setActive((i) => (i - 1 + CONFIG.gallery.length) % CONFIG.gallery.length);
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  const photo = active !== null ? CONFIG.gallery[active] : null;

  return (
    <div className={`min-h-screen overflow-x-hidden scroll-smooth bg-[#F9FAF6] text-[#1A1C1A] antialiased ${sans}`}>
      <header
        className={`sticky top-0 z-40 transition-shadow duration-300 ${
          scrolled ? "shadow-[0_12px_32px_-14px_rgba(1,45,29,0.4)]" : ""
        }`}
      >
        <div className="h-1 w-full bg-gradient-to-r from-[#012D1D] via-[#2F6B4F] to-[#C9A86A]" />
        <div className="border-b border-[#C1C8C2]/60 bg-[#F9FAF6]/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 md:px-12">
            <a href="#beranda" className="group flex items-center gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#012D1D] text-[#E2F1E8] shadow-sm ring-1 ring-black/5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:shadow-md sm:h-11 sm:w-11">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 3v6M9 6h6M6 21V11l6-4 6 4v10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="flex flex-col leading-tight">
                <span className={`${serif} text-[13px] font-semibold text-[#012D1D] sm:text-base lg:text-lg`}>
                  Pengabdian kepada Masyarakat
                </span>
                <span className="text-[11px] text-[#526259] sm:text-xs">Gereja Lahai Roi · Cijantung</span>
              </span>
            </a>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
              {NAV.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="rounded-full px-4 py-2 text-sm font-semibold text-[#414844] transition-colors hover:bg-[#012D1D]/5 hover:text-[#012D1D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#012D1D]"
                >
                  {label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="#cerita"
                className="hidden items-center gap-2 rounded-full bg-[#012D1D] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1B4332] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#012D1D] lg:inline-flex"
              >
                Baca Cerita
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>

              <button
                type="button"
                aria-label="Buka menu navigasi"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C1C8C2] bg-white text-[#012D1D] transition-colors hover:bg-[#F5F2EB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#012D1D] lg:hidden"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  {menuOpen ? (
                    <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                  ) : (
                    <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav className="animate-navdrop flex flex-col gap-1 border-t border-[#C1C8C2]/60 bg-[#F9FAF6] px-4 py-4 sm:px-6 lg:hidden" aria-label="Navigasi mobile">
              {NAV.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-[#414844] transition-colors hover:bg-[#012D1D]/5 hover:text-[#012D1D]"
                >
                  {label}
                </a>
              ))}
              <a
                href="#cerita"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#012D1D] px-5 py-3 text-sm font-semibold text-white"
              >
                Baca Cerita
              </a>
            </nav>
          )}
        </div>
      </header>

      <main>
        <section id="beranda" className="relative flex min-h-[72svh] items-end overflow-hidden bg-[#012D1D] sm:min-h-[82vh]">
          <Photo src={CONFIG.hero.src} alt={CONFIG.hero.alt} className="absolute inset-0 h-full w-full opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#012D1D] via-[#012D1D]/80 to-[#012D1D]/30" />
          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 md:px-12 md:py-24">
            <div className="flex max-w-4xl flex-col gap-4 sm:gap-6">
              <h1 className={`${serif} text-balance text-3xl font-semibold leading-tight text-white sm:text-5xl md:text-7xl`}>
                {CONFIG.hero.title}
              </h1>
              <p className="max-w-prose text-pretty text-base leading-7 text-[#E2F1E8] sm:text-lg sm:leading-8">{CONFIG.hero.text}</p>
              <p className="text-xs text-[#A5D0B9] sm:text-sm">
                {CONFIG.churchName} · {CONFIG.place}
              </p>
              <div>
                <a
                  href="#cerita"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#012D1D] transition-colors hover:bg-[#F5F2EB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:px-8 sm:py-4"
                >
                  Mulai membaca
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="cerita" aria-label="Cerita kegiatan">
          {CONFIG.stories.map((story, i) => (
            <div key={story.title} className={i % 2 ? "bg-[#F5F2EB]" : "bg-[#F9FAF6]"}>
              <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 py-10 sm:px-6 sm:py-14 md:px-12 md:py-24 lg:grid-cols-12 lg:gap-12">
                <Reveal className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                  <figure className="flex flex-col gap-2">
                    <div className="overflow-hidden rounded-sm bg-[#EAE4D7]">
                      <Photo src={story.src} alt={story.alt || story.title} className="aspect-[4/5] w-full sm:aspect-[4/3]" />
                    </div>
                    {story.caption ? (
                      <figcaption className="text-sm leading-6 text-[#414844]">{story.caption}</figcaption>
                    ) : null}
                  </figure>
                </Reveal>

                <Reveal className={`flex flex-col gap-3 sm:gap-4 lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}>
                  <span className="text-xl font-semibold text-[#012D1D] sm:text-2xl">{story.label}</span>
                  <h2 className={`${serif} text-balance text-xl font-semibold leading-tight sm:text-2xl md:text-3xl`}>{story.title}</h2>
                  <p className="max-w-prose whitespace-pre-line text-pretty text-sm leading-7 text-[#414844] sm:text-base">{story.text}</p>
                </Reveal>
              </div>
            </div>
          ))}
        </section>

        <section id="dokumentasi" className="bg-[#F9FAF6] py-10 sm:py-14 md:py-24">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 md:px-12 md:gap-10">
            <Reveal>
              <h2 className={`${serif} text-xl font-semibold sm:text-2xl md:text-4xl`}>Dokumentasi Kegiatan</h2>
              <p className="mt-3 max-w-prose text-sm leading-7 text-[#414844] sm:text-base">Klik foto untuk memperbesar.</p>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {CONFIG.gallery.map((item, i) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={(e) => openPhoto(i, e.currentTarget)}
                  aria-label={`Perbesar foto: ${item.title}`}
                  className="group overflow-hidden rounded-sm bg-[#EAE4D7] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#012D1D]"
                >
                  <Photo
                    src={item.src}
                    alt={item.alt || item.title}
                    className={`aspect-[4/5] w-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none sm:aspect-[4/3] ${item.imgClass || ""}`}
                  />
                  <span className="block bg-white px-4 py-3 text-center text-sm font-normal italic">{item.title}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="proses" className="bg-[#F5F2EB] py-10 sm:py-14 md:py-24">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 md:px-12 md:gap-12">
            <Reveal>
              <h2 className={`${serif} text-xl font-semibold sm:text-2xl md:text-3xl`}>Proses Kegiatan</h2>
            </Reveal>

            {CONFIG.steps.map((step, i) => (
              <Reveal key={step.title}>
                <article
                  className={`grid grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-8 ${
                    i < CONFIG.steps.length - 1 ? "border-b border-[#C1C8C2] pb-8 md:pb-12" : ""
                  }`}
                >
                  <div className={`grid gap-3 lg:col-span-6 ${step.src2 ? "sm:grid-cols-2" : ""}`}>
                    <div className="overflow-hidden rounded-sm bg-[#EAE4D7]">
                      <Photo src={step.src} alt={step.alt || step.title} className={`aspect-[4/5] w-full sm:aspect-[4/3] ${step.imgClass || ""}`} />
                    </div>
                    {step.src2 ? (
                      <div className="overflow-hidden rounded-sm bg-[#EAE4D7]">
                        <Photo src={step.src2} alt={step.alt2 || step.title} className="aspect-[4/5] w-full sm:aspect-[4/3]" />
                      </div>
                    ) : null}
                  </div>

                  <div className="flex flex-col gap-2 lg:col-span-6">
                    <h3 className={`${serif} text-xl font-semibold sm:text-2xl md:text-3xl`}>{step.title}</h3>
                    {step.text ? (
                      <p className="max-w-prose text-pretty text-sm leading-7 text-[#414844] sm:text-base">{step.text}</p>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="hasil" className="bg-[#012D1D] py-10 text-white sm:py-14 md:py-24">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 md:px-12 md:gap-12">
            <Reveal className="flex flex-col gap-3 sm:gap-4">
              <span className="text-sm font-semibold text-[#E2F1E8] sm:text-base">Hasil dan manfaat</span>
              <h2 className={`${serif} text-balance text-xl font-semibold leading-tight sm:text-2xl md:text-3xl`}>
                {CONFIG.result.title}
              </h2>
            </Reveal>

            <Reveal className="overflow-hidden rounded-sm bg-[#1B4332]">
              <Photo src={CONFIG.result.src} alt={CONFIG.result.alt} className="aspect-[4/5] w-full sm:aspect-[16/9]" />
            </Reveal>

            <Reveal className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
              {CONFIG.result.benefits.map((benefit) => (
                <div key={benefit.title} className="flex flex-col gap-2 border-t border-[#E2F1E8]/30 pt-5 sm:pt-6">
                  <h3 className={`${serif} text-xl font-semibold sm:text-2xl`}>{benefit.title}</h3>
                  <p className="text-pretty text-sm leading-7 text-[#E2F1E8] sm:text-base">{benefit.text}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#C1C8C2] bg-[#F5F2EB] py-10 sm:py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:px-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <span className={`${serif} text-xl font-semibold text-[#012D1D] sm:text-2xl`}>
              Pengabdian kepada Masyarakat
            </span>

            <a
              href="#beranda"
              className="inline-flex w-full items-center justify-center rounded-full border border-[#012D1D] px-7 py-3.5 text-sm font-semibold text-[#012D1D] transition-colors hover:bg-[#D5E7DB] sm:w-auto sm:px-8 sm:py-4"
            >
              Kembali ke atas
            </a>
          </div>

          <p className="border-t border-[#C1C8C2] pt-4 text-center text-xs leading-6 text-[#414844] sm:text-sm">
            {CONFIG.team} · {CONFIG.churchName}, {CONFIG.place} · {CONFIG.year}
          </p>
        </div>
      </footer>

      {photo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lb-title"
          onClick={(e) => e.target === e.currentTarget && closePhoto()}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#012D1D]/95 p-4 sm:p-6 md:p-12"
        >
          <div className="flex max-h-full w-full max-w-5xl flex-col gap-3 sm:gap-4">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 id="lb-title" className={`${serif} text-xl font-semibold text-white sm:text-2xl`}>
                  {photo.title}
                </h3>
                <p className="mt-1 text-xs text-[#A5D0B9] sm:text-sm">{active + 1} / {CONFIG.gallery.length}</p>
              </div>
              <button
                ref={closeBtn}
                type="button"
                onClick={closePhoto}
                aria-label="Tutup tampilan"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#1A1C1A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-11 sm:w-11"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div className="overflow-hidden rounded-sm bg-[#1B4332]">
              <Photo src={photo.src} alt={photo.alt || photo.title} className="mx-auto max-h-[60svh] w-full object-contain sm:max-h-[72vh]" />
            </div>

            <p className="max-w-prose text-sm leading-6 text-[#E2F1E8] sm:text-base">{photo.caption}</p>
            <p className="hidden text-xs text-[#A5D0B9] sm:block">Gunakan tombol panah kiri/kanan untuk berpindah foto, Esc untuk menutup.</p>
          </div>
        </div>
      )}
    </div>
  );
}
