import {
  IconCertificate,
  IconClipboardList,
  IconSchool,
  IconTargetArrow,
} from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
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

const studentHighlights = [
  {
    label: "Rata-rata Nilai",
    value: "88",
    helper: "Naik 3 poin sejak pekan lalu",
    icon: IconTargetArrow,
  },
  {
    label: "Kompetensi Tuntas",
    value: "24/28",
    helper: "4 kompetensi masih proses",
    icon: IconCertificate,
  },
  {
    label: "Tugas Menunggu",
    value: "2",
    helper: "Selesaikan sebelum 17 Mar",
    icon: IconClipboardList,
  },
  {
    label: "Ketidakhadiran",
    value: "1 hari",
    helper: "Izin - 5 Mar 2025",
    icon: IconSchool,
  },
]

const subjectGrades = [
  {
    subject: "Matematika",
    teacher: "Bpk. Hendra",
    score: 92,
    predicate: "A",
    status: "Tuntas",
  },
  {
    subject: "Bahasa Inggris",
    teacher: "Ibu Sari",
    score: 85,
    predicate: "B",
    status: "Tuntas",
  },
  {
    subject: "IPA Terapan",
    teacher: "Bpk. Dimas",
    score: 74,
    predicate: "C",
    status: "Remedial",
  },
]

const competencyProgress = [
  {
    name: "Berpikir Kritis",
    progress: 82,
    note: "Pertahankan refleksi setelah tugas proyek.",
  },
  {
    name: "Komunikasi",
    progress: 68,
    note: "Perlu latihan presentasi tambahan.",
  },
  {
    name: "Kreativitas",
    progress: 91,
    note: "Capai badge Emas di modul seni.",
  },
]

const weeklyAgenda = [
  {
    title: "Upload jurnal literasi",
    date: "14 Mar 2025",
    detail: "Unggah melalui portal tugas Bahasa Indonesia.",
  },
  {
    title: "Remedial IPA Terapan",
    date: "17 Mar 2025",
    detail: "Sesi tatap muka di Lab 2 pukul 15.00.",
  },
  {
    title: "Latihan presentasi bahasa",
    date: "19 Mar 2025",
    detail: "Persiapkan materi 3 slide dan latihan dengan kelompok.",
  },
]

const feedbackNotes = [
  {
    teacher: "Ibu Sari",
    subject: "Bahasa Inggris",
    note: "Pengucapan semakin baik, pertahankan latihan harian 10 menit.",
  },
  {
    teacher: "Bpk. Dimas",
    subject: "IPA Terapan",
    note: "Pelajari ulang konsep energi panas, materi remedial sudah tersedia di portal.",
  },
]

export default function SiswaDashboardPage() {
  return (
    <div className="@container/main flex flex-1 flex-col gap-6 py-4 md:py-6">
      <section className="grid gap-4 px-4 lg:px-6 @3xl/main:grid-cols-2 @5xl/main:grid-cols-4">
        {studentHighlights.map((item) => (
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
            <CardTitle>Nilai per Mata Pelajaran</CardTitle>
            <CardDescription>Gunakan nilai ini sebagai referensi sebelum rapor diterbitkan.</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mata Pelajaran</TableHead>
                  <TableHead>Pengajar</TableHead>
                  <TableHead className="text-right">Nilai Akhir</TableHead>
                  <TableHead className="text-right">Predikat</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subjectGrades.map((subject) => (
                  <TableRow key={subject.subject}>
                    <TableCell className="font-medium">{subject.subject}</TableCell>
                    <TableCell>{subject.teacher}</TableCell>
                    <TableCell className="text-right font-semibold tabular-nums">{subject.score}</TableCell>
                    <TableCell className="text-right">{subject.predicate}</TableCell>
                    <TableCell>
                      <Badge variant={subject.status === "Tuntas" ? "secondary" : "destructive"}>
                        {subject.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Agenda Minggu Ini</CardTitle>
            <CardDescription>Atur prioritas agar tugas selesai tepat waktu.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {weeklyAgenda.map((item) => (
              <div key={item.title} className="rounded-lg border p-3">
                <p className="text-sm font-semibold leading-tight">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.date}</p>
                <Separator className="my-3" />
                <p className="text-sm text-muted-foreground">{item.detail}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid grid-cols-1 gap-6 px-4 pb-4 lg:px-6 lg:pb-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Progres Kompetensi</CardTitle>
            <CardDescription>Pantau kompetensi yang sudah unggul dan yang perlu ditingkatkan.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {competencyProgress.map((competency) => (
              <div key={competency.name} className="rounded-lg border p-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-semibold leading-tight">{competency.name}</p>
                  <span className="text-sm font-semibold tabular-nums">{competency.progress}%</span>
                </div>
                <Progress value={competency.progress} className="mt-3" />
                <p className="mt-3 text-sm text-muted-foreground">{competency.note}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Catatan Guru</CardTitle>
            <CardDescription>Masukan personal yang membantu peningkatan belajar.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {feedbackNotes.map((feedback) => (
              <div key={feedback.subject} className="rounded-lg border p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold leading-tight">{feedback.subject}</span>
                  <Badge variant="secondary">{feedback.teacher}</Badge>
                </div>
                <Separator className="my-3" />
                <p className="text-sm text-muted-foreground">{feedback.note}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
