import Link from "next/link"
import {
  IconClipboardText,
  IconReportAnalytics,
  IconSparkles,
  IconUsersGroup,
} from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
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

const teacherHighlights = [
  {
    label: "Penilaian Perlu Review",
    value: "8",
    helper: "Butuh validasi sebelum publish",
    icon: IconClipboardText,
  },
  {
    label: "Siswa Butuh Remedial",
    value: "12",
    helper: "Terbanyak pada Matematika",
    icon: IconUsersGroup,
  },
  {
    label: "Kompetensi Tuntas",
    value: "86%",
    helper: "+4% dibanding minggu lalu",
    icon: IconSparkles,
  },
  {
    label: "Rapor Siap Publish",
    value: "3 kelas",
    helper: "Pastikan narasi telah ditinjau",
    icon: IconReportAnalytics,
  },
]

const upcomingAssessments = [
  {
    className: "VIII-B",
    subject: "IPA Terapan",
    title: "Projek Energi Terbarukan",
    date: "15 Mar 2025",
    weight: "25%",
    competencies: ["IPT.3.1", "IPT.3.2"],
  },
  {
    className: "VII-A",
    subject: "Matematika",
    title: "Kuis Statistika",
    date: "16 Mar 2025",
    weight: "15%",
    competencies: ["MTK.2.4"],
  },
  {
    className: "IX-C",
    subject: "Bahasa Inggris",
    title: "Presentasi Proyek",
    date: "18 Mar 2025",
    weight: "20%",
    competencies: ["BING.4.1", "BING.4.2"],
  },
]

const competencySummary = [
  {
    name: "Literasi Sains",
    mastery: 78,
    threshold: "Ambang tuntas 75",
  },
  {
    name: "Pemecahan Masalah",
    mastery: 64,
    threshold: "Perlu rencana remedial",
  },
  {
    name: "Kolaborasi",
    mastery: 91,
    threshold: "Pertahankan strategi proyek",
  },
]

const syncQueue = [
  {
    title: "Penilaian Harian VII-A - Matematika",
    status: "Menunggu unggah",
    detail: "12 entri baru",
  },
  {
    title: "Lampiran foto proyek VIII-B",
    status: "Sedang diunggah",
    detail: "8 file (24 MB)",
  },
  {
    title: "Catatan remedial siswa IX-C",
    status: "Selesai",
    detail: "Sinkron 2 menit lalu",
  },
]

const remedialFocus = [
  {
    student: "Rama Wijaya",
    className: "VII-A",
    subject: "Matematika",
    need: "Pengayaan data dan diagram",
    action: "Jadwalkan sesi 18 Mar",
  },
  {
    student: "Aisyah Putri",
    className: "VIII-B",
    subject: "IPA Terapan",
    need: "Refleksi proyek energi",
    action: "Berikan rubrik contoh",
  },
]

export default function GuruDashboardPage() {
  return (
    <div className="@container/main flex flex-1 flex-col gap-6 py-4 md:py-6">
      <section className="px-4 lg:px-6">
        <Card className="border-dashed bg-primary/5">
          <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle className="text-xl">Tindakan Cepat</CardTitle>
              <CardDescription>Mulai input manual atau unggah template Excel RaportSiswa.</CardDescription>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/dashboard/guru/input">Input Penilaian</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/dashboard/guru/import">Impor Excel</Link>
              </Button>
            </div>
          </CardHeader>
        </Card>
      </section>

      <section className="grid gap-4 px-4 lg:px-6 @3xl/main:grid-cols-2 @5xl/main:grid-cols-4">
        {teacherHighlights.map((item) => (
          <Card key={item.label} className="border-none bg-primary/5">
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
            <CardTitle>Agenda Penilaian</CardTitle>
            <CardDescription>Pastikan rubrik siap sebelum tanggal pelaksanaan.</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Kelas</TableHead>
                  <TableHead>Mapel</TableHead>
                  <TableHead>Judul Penilaian</TableHead>
                  <TableHead>Tanggal</TableHead>
                  <TableHead>Bobot</TableHead>
                  <TableHead>Kompetensi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {upcomingAssessments.map((assessment) => (
                  <TableRow key={assessment.title}>
                    <TableCell>{assessment.className}</TableCell>
                    <TableCell>{assessment.subject}</TableCell>
                    <TableCell className="font-medium">{assessment.title}</TableCell>
                    <TableCell>{assessment.date}</TableCell>
                    <TableCell>{assessment.weight}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {assessment.competencies.map((code) => (
                          <Badge key={code} variant="outline">
                            {code}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Antrian Sinkronisasi</CardTitle>
            <CardDescription>Lihat status data yang akan dikirim ke cloud.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {syncQueue.map((item, index) => (
              <div key={item.title} className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium leading-tight">{item.title}</span>
                  <Badge variant={index === 2 ? "default" : "secondary"}>{item.status}</Badge>
                </div>
                <span className="text-sm text-muted-foreground">{item.detail}</span>
                {index < syncQueue.length - 1 && <Separator className="my-2" />}
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid grid-cols-1 gap-6 px-4 pb-4 lg:px-6 lg:pb-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Capaian Kompetensi</CardTitle>
            <CardDescription>Monitor ketuntasan dan rencanakan tindak lanjut.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {competencySummary.map((competency) => (
              <div key={competency.name} className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium">{competency.name}</span>
                  <span className="text-muted-foreground">{competency.threshold}</span>
                </div>
                <Progress value={competency.mastery} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fokus Remedial</CardTitle>
            <CardDescription>Siswa dengan prioritas tindak lanjut minggu ini.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {remedialFocus.map((item) => (
              <div key={item.student} className="rounded-lg border p-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="font-semibold leading-tight">{item.student}</div>
                  <Badge variant="secondary">{item.className}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{item.subject}</p>
                <Separator className="my-3" />
                <p className="text-sm font-medium">{item.need}</p>
                <p className="text-xs text-muted-foreground">{item.action}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
