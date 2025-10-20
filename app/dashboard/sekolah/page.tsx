import Link from "next/link"
import {
  IconBuildingCommunity,
  IconCalendarStats,
  IconChartHistogram,
  IconCloudUpload,
  IconIdBadge,
  IconUsersGroup,
} from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const schoolAdminStats = [
  {
    label: "Total Siswa Aktif",
    value: "1.245",
    helper: "+35 siswa baru tahun ini",
    icon: IconUsersGroup,
  },
  {
    label: "Guru Terdaftar",
    value: "86",
    helper: "12 guru belum menyelesaikan onboarding",
    icon: IconIdBadge,
  },
  {
    label: "Kelas Berjalan",
    value: "54",
    helper: "Semester Genap 2024/2025",
    icon: IconBuildingCommunity,
  },
  {
    label: "Tingkat Sinkronisasi",
    value: "97%",
    helper: "Hanya 3 perangkat offline",
    icon: IconCloudUpload,
  },
]

const implementationMilestones = [
  {
    step: "Konfigurasi Kurikulum",
    detail: "CP & TP untuk Kurikulum Merdeka",
    progress: 100,
  },
  {
    step: "Distribusi Akun Guru",
    detail: "Email undangan otomatis + panduan onboarding",
    progress: 76,
  },
  {
    step: "Input Nilai Semester",
    detail: "Target selesai sebelum 30 Maret",
    progress: 42,
  },
]

const importJobs = [
  {
    name: "Roster Semester Genap",
    status: "Selesai",
    records: "1.254 baris",
    updatedAt: "10 Mar 2025",
  },
  {
    name: "Penilaian Ulangan Harian",
    status: "Dalam proses",
    records: "320 baris",
    updatedAt: "Sedang memvalidasi",
  },
  {
    name: "Data Kehadiran",
    status: "Gagal",
    records: "180 baris",
    updatedAt: "Kolom tanggal tidak valid",
  },
]

const priorityActions = [
  {
    title: "Tuntaskan onboarding guru baru",
    description: "12 guru belum membuat password pertama mereka.",
    cta: "Kirim ulang tautan",
  },
  {
    title: "Validasi penilaian mapel wajib",
    description: "Pastikan bobot Matematika dan Bahasa Indonesia sudah sesuai kebijakan sekolah.",
    cta: "Buka pengaturan bobot",
  },
]

const assessmentPolicies = [
  {
    label: "Bobot Penilaian",
    value: "Har. 35% / Proj. 30% / Sum. 35%",
  },
  {
    label: "Skala Konversi",
    value: "A ≥ 90, B ≥ 80, C ≥ 70, D < 70",
  },
  {
    label: "Ambang Remedial",
    value: "Nilai akhir < 75",
  },
]

export default function SekolahDashboardPage() {
  return (
    <div className="@container/main flex flex-1 flex-col gap-6 py-4 md:py-6">
      <section className="px-4 lg:px-6">
        <Card className="border-dashed bg-primary/5">
          <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle className="text-xl">Tindakan Cepat Admin Sekolah</CardTitle>
              <CardDescription>Kelola roster atau input manual penugasan sebelum jadwal penilaian.</CardDescription>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/dashboard/sekolah/input">Input Data</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/dashboard/sekolah/import">Impor Excel</Link>
              </Button>
            </div>
          </CardHeader>
        </Card>
      </section>

      <section className="grid gap-4 px-4 lg:px-6 @3xl/main:grid-cols-2 @5xl/main:grid-cols-4">
        {schoolAdminStats.map((item) => (
          <Card key={item.label} className="border-none bg-muted/40">
            <CardHeader className="flex flex-row items-start justify-between gap-4">
              <div>
                <CardDescription>{item.label}</CardDescription>
                <CardTitle className="text-3xl font-semibold tabular-nums">
                  {item.value}
                </CardTitle>
                <p className="text-sm text-muted-foreground">{item.helper}</p>
              </div>
              <item.icon className="size-10 text-primary" />
            </CardHeader>
          </Card>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-6 px-4 lg:px-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Monitor Implementasi</CardTitle>
            <CardDescription>Kawal adopsi RaportSiswa di seluruh unit.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {implementationMilestones.map((milestone) => (
              <div key={milestone.step} className="rounded-lg border p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold leading-tight">{milestone.step}</p>
                    <p className="text-sm text-muted-foreground">{milestone.detail}</p>
                  </div>
                  <span className="text-sm font-semibold tabular-nums">{milestone.progress}%</span>
                </div>
                <Progress value={milestone.progress} className="mt-3" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Aksi Prioritas</CardTitle>
            <CardDescription>Kerjakan tugas yang berdampak langsung pada mutu data.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {priorityActions.map((action) => (
              <div key={action.title} className="rounded-lg border p-3">
                <p className="font-semibold leading-tight">{action.title}</p>
                <p className="text-sm text-muted-foreground">{action.description}</p>
                <Separator className="my-3" />
                <button className="text-sm font-semibold text-primary hover:underline">
                  {action.cta}
                </button>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid grid-cols-1 gap-6 px-4 pb-4 lg:px-6 lg:pb-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Status Impor & Ekspor</CardTitle>
            <CardDescription>Pantau batch data yang masuk ke sistem.</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Pekerjaan</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Jumlah Data</TableHead>
                  <TableHead>Pembaruan Terakhir</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {importJobs.map((job) => (
                  <TableRow key={job.name}>
                    <TableCell className="font-medium">{job.name}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          job.status === "Selesai"
                            ? "default"
                            : job.status === "Dalam proses"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {job.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{job.records}</TableCell>
                    <TableCell>{job.updatedAt}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Kebijakan Penilaian</CardTitle>
            <CardDescription>Ringkasan aturan yang berlaku di sekolah.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {assessmentPolicies.map((policy) => (
              <div key={policy.label} className="rounded-lg border p-3">
                <p className="text-sm font-semibold leading-tight">{policy.label}</p>
                <p className="text-sm text-muted-foreground">{policy.value}</p>
              </div>
            ))}
            <Separator className="my-1" />
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <IconChartHistogram className="size-5 text-primary" />
              <span>Analitik ketercapaian otomatis akan diperbarui setiap malam pukul 23.00.</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <IconCalendarStats className="size-5 text-primary" />
              <span>Jadwalkan rapor online dibuka pada 5 April 2025.</span>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
