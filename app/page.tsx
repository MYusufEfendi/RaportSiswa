"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  CheckCircle2,
  FileSpreadsheet,
  GraduationCap,
  Layers,
  Link2,
  ShieldCheck,
  Signal,
  Sparkles,
  Users2,
  WifiOff,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { AuthButtons, HeroAuthButtons } from "@/components/auth-buttons";

const personaSections = [
  {
    title: "Guru",
    description:
      "Kelola kelas, input nilai secepat spreadsheet, dan terbitkan rapor digital yang siap dibagikan.",
    icon: GraduationCap,
    accent: "from-indigo-500/10 to-violet-500/10 dark:from-indigo-500/20 dark:to-violet-500/10",
    highlights: [
      "Grid nilai seperti spreadsheet dengan validasi otomatis dan tagging kompetensi.",
      "Analitik kelas: median, ketuntasan, outlier, dan rekomendasi remedial instan.",
      "Terbitkan rapor PDF dengan narasi otomatis, tanda tangan digital, dan share link aman.",
    ],
  },
  {
    title: "Siswa",
    description:
      "Portal pribadi untuk memantau progres belajar, catatan guru, hingga mengunduh rapor kapan saja.",
    icon: Users2,
    accent: "from-emerald-500/10 to-cyan-500/10 dark:from-emerald-500/20 dark:to-cyan-500/10",
    highlights: [
      "Dashboard nilai per mapel & kompetensi dengan grafik progres yang intuitif.",
      "Akses rapor online maupun offline dengan proteksi token dan masa berlaku.",
      "Catatan guru dan rekomendasi remedial terpersonalisasi untuk tiap penilaian.",
    ],
  },
  {
    title: "Superadmin & Admin Sekolah",
    description:
      "Awasi banyak sekolah, atur paket, kuota, promo, dan pastikan kepatuhan data berjalan rapi.",
    icon: ShieldCheck,
    accent: "from-amber-500/10 to-orange-500/10 dark:from-amber-500/20 dark:to-orange-500/10",
    highlights: [
      "Manajemen multi-tenant lengkap dengan kuota siswa, kelas, penilaian, dan storage.",
      "Promo, kupon, serta usage meter real-time untuk tiap sekolah.",
      "Audit trail mendetail untuk setiap perubahan nilai, rapor, dan sinkronisasi.",
    ],
  },
];

const crossPlatformFeatures = [
  {
    title: "Offline-first",
    description:
      "Semua input nilai disimpan ke IndexedDB/SQLite terlebih dahulu, lalu sinkron otomatis saat koneksi kembali stabil.",
    icon: WifiOff,
  },
  {
    title: "Sinkronisasi Aman",
    description:
      "Antrean sinkronisasi idempoten dengan deteksi konflik last-writer-wins dan audit log untuk rekonsiliasi manual.",
    icon: Signal,
  },
  {
    title: "Integrasi Supabase",
    description:
      "PostgreSQL, Auth, dan Storage dalam satu platform — lengkap dengan kebijakan Row Level Security per peran.",
    icon: Layers,
  },
  {
    title: "Impor & Ekspor Fleksibel",
    description:
      "Template Excel siap pakai, mapping kolom interaktif, serta laporan error per baris untuk data bersih.",
    icon: FileSpreadsheet,
  },
  {
    title: "Share Aman",
    description:
      "Rapor dapat dibagikan lewat link bertoken, masa berlaku otomatis, dan opsi pencabutan manual.",
    icon: Link2,
  },
  {
    title: "Analitik Real-time",
    description:
      "Pantau performa kelas, capaian kompetensi, serta tren sekolah secara menyeluruh dalam satu dasbor.",
    icon: BarChart3,
  },
];

const workflowSteps = [
  {
    step: "1",
    title: "Setup Sekolah",
    description:
      "Superadmin mengaktifkan tahun ajaran, kurikulum, dan mengimpor roster siswa/guru beserta kelasnya.",
  },
  {
    step: "2",
    title: "Input & Analitik Nilai",
    description:
      "Guru membuat penilaian baru, mengisi grid nilai, lalu meninjau analitik dan rekomendasi remedial otomatis.",
  },
  {
    step: "3",
    title: "Terbitkan Rapor",
    description:
      "Komposisi nilai akhir dihitung otomatis, narasi capaian dapat disunting, dan rapor siap ditandatangani digital.",
  },
  {
    step: "4",
    title: "Bagikan & Pantau",
    description:
      "Siswa menerima notifikasi, mengunduh rapor, sementara admin memantau kuota dan jejak audit di pusat kontrol.",
  },
];

const planCards = [
  {
    name: "Free",
    badge: "Cocok untuk sekolah kecil",
    limits: [
      "Maks 50 siswa & 3 kelas",
      "100 penilaian/bulan",
      "Storage 200 MB",
      "Ekspor 10 & share rapor 30 per bulan",
    ],
    cta: "Mulai Gratis",
  },
  {
    name: "Pro",
    badge: "Skalakan tanpa batas",
    limits: [
      "Kuota siswa, kelas, penilaian fleksibel",
      "Storage besar & prioritas sinkronisasi",
      "Ekspor massal tanpa batas praktis",
      "Kontrol akses & audit lanjutan",
    ],
    cta: "Hubungi Kami",
  },
];

const quickHighlights = [
  {
    label: "Multi-tenant",
    description: "Kelola banyak sekolah dan cabang dalam satu platform terpadu.",
  },
  {
    label: "Kurikulum Fleksibel",
    description: "Dukung Kurikulum Merdeka, K13, atau struktur kompetensi kustom.",
  },
  {
    label: "Predikat Otomatis",
    description: "Konversi nilai ke predikat A/B/C dengan skala yang dapat dikonfigurasi per sekolah.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="absolute inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(circle_at_top,_#4f46e5_0%,_rgba(79,70,229,0)_60%)] opacity-40 dark:opacity-60" />
      <header className="relative px-4 sm:px-6 lg:px-8">
        <div className="flex justify-end pt-4">
          <div className="flex items-center gap-2">
            <AuthButtons />
            <ThemeToggle />
          </div>
        </div>

        <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 pb-16 pt-10 text-center sm:pt-16">
          <Badge className="bg-white/80 text-indigo-600 shadow-sm backdrop-blur dark:bg-slate-900/60 dark:text-indigo-300">
            Platform Rapor Multi-tenant
          </Badge>
          <div className="flex flex-col items-center gap-4 sm:gap-6">
            <div className="relative flex items-center gap-3 sm:gap-4">
              <div className="relative h-14 w-14 sm:h-16 sm:w-16">
                <Image
                  src="/codeguide-logo.png"
                  alt="RaportSiswa Logo"
                  fill
                  className="rounded-2xl border border-white/60 bg-white/60 p-2 shadow-lg backdrop-blur dark:border-slate-800 dark:bg-slate-900/80"
                />
              </div>
              <div>
                <h1 className="font-parkinsans text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                  RaportSiswa
                </h1>
                <p className="mt-1 text-lg text-slate-600 sm:text-xl dark:text-slate-300">
                  Satu platform untuk penilaian harian, capaian kompetensi, dan penerbitan rapor digital yang aman.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {quickHighlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-4 py-2 text-sm shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200"
                >
                  <BadgeCheck className="h-4 w-4 text-indigo-500 dark:text-indigo-300" />
                  <div className="text-left">
                    <p className="font-medium text-slate-900 dark:text-white">{item.label}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-4">
            <HeroAuthButtons />
            <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Bekerja offline terlebih dahulu, sinkron otomatis saat online, dan tetap patuh pada kebijakan keamanan sekolah.
            </p>
          </div>
        </div>
      </header>

      <main className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 pb-24 sm:px-6 lg:px-8">
        <section>
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
              Fitur Spesifik per Peran
            </h2>
            <Button asChild variant="ghost" size="sm" className="hidden sm:flex">
              <Link href="#workflow">
                Lihat alur kerja
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {personaSections.map((section) => (
              <Card
                key={section.title}
                className={`h-full border border-slate-200/70 bg-white/80 p-6 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/80 ${section.accent}`}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 shadow-sm backdrop-blur dark:bg-slate-950/80">
                    <section.icon className="h-6 w-6 text-indigo-600 dark:text-indigo-300" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{section.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{section.description}</p>
                  </div>
                </div>
                <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                  {section.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-indigo-500 dark:text-indigo-300" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Fitur Lintas Platform</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Dirancang untuk tetap tangguh meski koneksi tidak stabil, lengkap dengan keamanan menyeluruh.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {crossPlatformFeatures.map((feature) => (
              <Card
                key={feature.title}
                className="border border-slate-200/70 bg-white/80 p-5 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{feature.title}</h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">{feature.description}</p>
              </Card>
            ))}
          </div>
        </section>

        <section id="workflow">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Alur Kerja Utama</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Dari setup sekolah hingga rapor diterbitkan, semuanya disusun agar guru fokus pada pembelajaran.
              </p>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/documentation/project_requirements_document.md" target="_blank" rel="noopener noreferrer" prefetch={false}>
                Dokumentasi lengkap
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {workflowSteps.map((step) => (
              <Card
                key={step.title}
                className="flex h-full flex-col border border-slate-200/70 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 font-semibold text-white dark:bg-indigo-500">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{step.title}</h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">{step.description}</p>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Free vs Pro</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Fitur sama, hanya batas pemakaian yang membedakan. Upgrade kapan saja saat kebutuhan bertambah.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {planCards.map((plan) => (
              <Card
                key={plan.name}
                className="border border-slate-200/70 bg-white/80 p-6 shadow-lg backdrop-blur dark:border-slate-800 dark:bg-slate-900/80"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{plan.name}</h3>
                      <Badge variant="secondary" className="bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
                        {plan.badge}
                      </Badge>
                    </div>
                  </div>
                  <Sparkles className="h-5 w-5 text-indigo-500 dark:text-indigo-300" />
                </div>
                <ul className="mb-6 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                  {plan.limits.map((limit) => (
                    <li key={limit} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-500 dark:text-emerald-300" />
                      <span>{limit}</span>
                    </li>
                  ))}
                </ul>
                <Button variant={plan.name === "Pro" ? "default" : "outline"} className="w-full">
                  {plan.cta}
                </Button>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <Card className="border border-indigo-200/60 bg-gradient-to-r from-indigo-500/20 via-sky-500/20 to-emerald-500/20 p-6 shadow-lg backdrop-blur dark:border-indigo-500/30 dark:from-indigo-500/10 dark:via-sky-500/10 dark:to-emerald-500/10">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Siap menghidupkan rapor digital sekolah Anda?</h2>
                <p className="mt-2 max-w-xl text-sm text-slate-700 dark:text-slate-300">
                  Tim RaportSiswa membantu dari migrasi data, konfigurasi kurikulum, hingga pelatihan guru. Mari jadikan penilaian lebih
                  transparan dan berdampak.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="min-w-[180px]">
                  <Link href="/sign-up">
                    Coba Sekarang
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="min-w-[180px]">
                  <Link href="mailto:halo@raportsiswa.id">Hubungi Tim</Link>
                </Button>
              </div>
            </div>
          </Card>
        </section>
      </main>
    </div>
  );
}
