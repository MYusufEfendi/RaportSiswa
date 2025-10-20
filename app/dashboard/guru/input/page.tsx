"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { zodResolver } from "@hookform/resolvers/zod"
import { useFieldArray, useForm } from "react-hook-form"
import { z } from "zod"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"

const classes = [
  { id: "vii-a", label: "VII-A" },
  { id: "vii-b", label: "VII-B" },
  { id: "viii-b", label: "VIII-B" },
  { id: "ix-c", label: "IX-C" },
]

const subjects = [
  { id: "matematika", label: "Matematika" },
  { id: "ipa-terapan", label: "IPA Terapan" },
  { id: "bahasa-indonesia", label: "Bahasa Indonesia" },
  { id: "bahasa-inggris", label: "Bahasa Inggris" },
]

const assessmentTypes = [
  { id: "harian", label: "Penilaian Harian" },
  { id: "projek", label: "Projek" },
  { id: "sumatif", label: "Sumatif" },
]

const scaleOptions = [
  { id: "100", label: "0 - 100" },
  { id: "rubrik-4", label: "Rubrik 1 - 4" },
  { id: "custom", label: "Custom" },
]

const students = [
  { id: "s-1", name: "Rama Wijaya" },
  { id: "s-2", name: "Aisyah Putri" },
  { id: "s-3", name: "Daniel Pratama" },
  { id: "s-4", name: "Lina Sari" },
]

const componentSchema = z.object({
  id: z.string(),
  label: z.string().min(2, "Nama komponen wajib diisi"),
  maxScore: z
    .coerce
    .number({ invalid_type_error: "Masukkan angka" })
    .positive("Nilai maksimum harus lebih dari 0"),
  weight: z
    .coerce
    .number({ invalid_type_error: "Masukkan angka" })
    .positive("Bobot harus lebih dari 0"),
})

const assessmentSchema = z
  .object({
    classId: z.string().min(1, "Pilih kelas"),
    subjectId: z.string().min(1, "Pilih mapel"),
    assessmentName: z.string().min(3, "Nama penilaian minimal 3 karakter"),
    assessmentType: z.string().min(1, "Pilih jenis penilaian"),
    scheduleDate: z.string().min(1, "Tanggal wajib diisi"),
    weight: z
      .coerce
      .number({ invalid_type_error: "Masukkan angka" })
      .min(1, "Bobot minimal 1%")
      .max(100, "Bobot maksimal 100%"),
    scale: z.string().min(1, "Pilih skala penilaian"),
    competencies: z.array(z.string()).min(1, "Tambahkan minimal satu kompetensi"),
    notes: z.string().optional(),
    components: z.array(componentSchema).min(1, "Minimal satu komponen penilaian"),
  })
  .superRefine((values, ctx) => {
    const totalComponentWeight = values.components.reduce((sum, component) => sum + component.weight, 0)
    if (totalComponentWeight !== 100) {
      ctx.addIssue({
        path: ["components"],
        code: z.ZodIssueCode.custom,
        message: "Total bobot komponen harus 100%",
      })
    }
  })

type AssessmentFormValues = z.infer<typeof assessmentSchema>

type StudentScores = Record<string, Record<string, string>>

type SummaryRow = {
  id: string
  name: string
  finalScore: number
  grade: string
  missing: number
}

const defaultValues = {
  classId: "vii-a",
  subjectId: "matematika",
  assessmentName: "Projek Statistika Mingguan",
  assessmentType: "projek",
  scheduleDate: "2025-03-18",
  weight: 25,
  scale: "100",
  competencies: ["MTK.3.2"],
  notes: "Gunakan rubrik kolaborasi dan ketelitian data.",
  components: [
    { id: "observasi", label: "Observasi proses", maxScore: 100, weight: 40 },
    { id: "produk", label: "Kualitas produk", maxScore: 100, weight: 35 },
    { id: "presentasi", label: "Presentasi tim", maxScore: 100, weight: 25 },
  ],
} satisfies Partial<AssessmentFormValues>

const gradeFromScore = (score: number) => {
  if (score >= 90) return "A"
  if (score >= 80) return "B"
  if (score >= 70) return "C"
  if (score >= 60) return "D"
  return "E"
}

export default function GuruInputPage() {
  const form = useForm<AssessmentFormValues>({
    resolver: zodResolver(assessmentSchema),
    defaultValues,
    mode: "onBlur",
  })

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "components",
  })

  const [competencyDraft, setCompetencyDraft] = useState("")
  const [scores, setScores] = useState<StudentScores>({})

  const components = form.watch("components")
  const competencies = form.watch("competencies")

  const summary = useMemo<SummaryRow[]>(() => {
    const totalWeight = components.reduce((sum, component) => sum + component.weight, 0)
    return students.map((student) => {
      const componentScores = scores[student.id] ?? {}
      const weightedTotal = components.reduce((acc, component) => {
        const rawScore = Number(componentScores[component.id] ?? "0")
        const clamped = Number.isFinite(rawScore) ? Math.max(0, Math.min(rawScore, component.maxScore)) : 0
        const ratio = component.maxScore > 0 ? clamped / component.maxScore : 0
        return acc + ratio * component.weight
      }, 0)
      const finalScore = totalWeight > 0 ? Math.round((weightedTotal / totalWeight) * 100) : 0
      const missing = components.filter((component) => !componentScores[component.id]).length
      return {
        id: student.id,
        name: student.name,
        finalScore,
        grade: gradeFromScore(finalScore),
        missing,
      }
    })
  }, [components, scores])

  const onSubmit = (values: AssessmentFormValues) => {
    console.log("Draft assessment", values)
    console.log("Scores", summary)
  }

  const handleAddCompetency = () => {
    const trimmed = competencyDraft.trim()
    if (!trimmed) return
    if (competencies.includes(trimmed)) {
      setCompetencyDraft("")
      return
    }
    form.setValue("competencies", [...competencies, trimmed], { shouldValidate: true })
    setCompetencyDraft("")
  }

  const handleScoreChange = (studentId: string, componentId: string, value: string) => {
    setScores((prev) => ({
      ...prev,
      [studentId]: {
        ...(prev[studentId] ?? {}),
        [componentId]: value,
      },
    }))
  }

  return (
    <div className="flex flex-1 flex-col gap-6 py-6">
      <header className="px-4 lg:px-6">
        <h1 className="text-2xl font-semibold">Input Penilaian Guru</h1>
        <p className="text-sm text-muted-foreground">
          Susun penilaian berbasis kompetensi, atur bobot komponen, dan catat nilai siswa secara offline terlebih dahulu.
        </p>
      </header>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6">
          <section className="px-4 lg:px-6">
            <Card>
              <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <CardTitle>Detail Penilaian</CardTitle>
                  <CardDescription>Pastikan bobot komponen total 100% dan kompetensi sesuai kurikulum aktif.</CardDescription>
                </div>
                <Button variant="outline" asChild>
                  <Link href="/dashboard/guru/import">Impor dari Excel</Link>
                </Button>
              </CardHeader>
              <CardContent className="grid gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="classId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Kelas</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih kelas" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {classes.map((item) => (
                            <SelectItem value={item.id} key={item.id}>
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="subjectId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mapel</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih mapel" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {subjects.map((item) => (
                            <SelectItem value={item.id} key={item.id}>
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="assessmentName"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Judul Penilaian</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: Projek Statistika Mingguan" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="assessmentType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Jenis Penilaian</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih jenis" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {assessmentTypes.map((item) => (
                            <SelectItem value={item.id} key={item.id}>
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="scheduleDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tanggal Pelaksanaan</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="weight"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Bobot terhadap nilai akhir (%)</FormLabel>
                      <FormControl>
                        <Input type="number" min={1} max={100} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="scale"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Skala Penilaian</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih skala" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {scaleOptions.map((item) => (
                            <SelectItem value={item.id} key={item.id}>
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="md:col-span-2">
                  <Label>Kompetensi Terkait</Label>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    {competencies.map((competency) => (
                      <Badge key={competency} variant="secondary">
                        {competency}
                        <button
                          type="button"
                          className="ml-2 text-xs font-semibold"
                          onClick={() =>
                            form.setValue(
                              "competencies",
                              competencies.filter((item) => item !== competency),
                              { shouldValidate: true },
                            )
                          }
                        >
                          ×
                        </button>
                      </Badge>
                    ))}
                    <div className="flex items-center gap-2">
                      <Input
                        placeholder="Tambah kompetensi (mis. MTK.3.4)"
                        value={competencyDraft}
                        onChange={(event) => setCompetencyDraft(event.target.value.toUpperCase())}
                        className="w-56"
                      />
                      <Button type="button" variant="outline" onClick={handleAddCompetency}>
                        Tambah
                      </Button>
                    </div>
                  </div>
                  <FormMessage>{form.formState.errors.competencies?.message}</FormMessage>
                </div>

                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Catatan Instruksi untuk Guru / Asesor</FormLabel>
                      <FormControl>
                        <Textarea rows={3} placeholder="Contoh: Gunakan rubrik kolaborasi saat observasi tim." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </section>

          <section className="px-4 lg:px-6">
            <Card>
              <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <CardTitle>Komponen Penilaian</CardTitle>
                  <CardDescription>Definisikan rubrik dan bobot per komponen.</CardDescription>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    append({
                      id: `komponen-${fields.length + 1}`,
                      label: "Komponen Baru",
                      maxScore: 100,
                      weight: 10,
                    })
                  }
                >
                  Tambah Komponen
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                {fields.map((field, index) => (
                  <div key={field.id} className="grid gap-4 rounded-lg border p-4 md:grid-cols-4">
                    <FormField
                      control={form.control}
                      name={`components.${index}.label` as const}
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Nama Komponen</FormLabel>
                          <FormControl>
                            <Input placeholder="Mis. Observasi proses" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`components.${index}.maxScore` as const}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nilai Maksimum</FormLabel>
                          <FormControl>
                            <Input type="number" min={1} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`components.${index}.weight` as const}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Bobot (%)</FormLabel>
                          <FormControl>
                            <Input type="number" min={1} max={100} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {fields.length > 1 ? (
                      <div className="flex items-end justify-end">
                        <Button type="button" variant="ghost" onClick={() => remove(index)}>
                          Hapus
                        </Button>
                      </div>
                    ) : null}
                  </div>
                ))}
                {form.formState.errors.components && (
                  <p className="text-sm font-medium text-destructive">{form.formState.errors.components.message as string}</p>
                )}
              </CardContent>
            </Card>
          </section>

          <section className="px-4 lg:px-6">
            <Card>
              <CardHeader>
                <CardTitle>Grid Nilai Siswa</CardTitle>
                <CardDescription>Nilai akan disinkronkan otomatis ketika perangkat kembali online.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="min-w-[200px]">Siswa</TableHead>
                        {components.map((component) => (
                          <TableHead key={component.id} className="min-w-[160px]">
                            {component.label}
                            <div className="text-xs text-muted-foreground">
                              Maks. {component.maxScore}
                            </div>
                          </TableHead>
                        ))}
                        <TableHead className="min-w-[120px]">Rerata</TableHead>
                        <TableHead className="min-w-[120px]">Predikat</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {students.map((student) => {
                        const studentSummary = summary.find((item) => item.id === student.id)
                        return (
                          <TableRow key={student.id}>
                            <TableCell className="font-medium">{student.name}</TableCell>
                            {components.map((component) => (
                              <TableCell key={component.id}>
                                <Input
                                  type="number"
                                  min={0}
                                  max={component.maxScore}
                                  value={scores[student.id]?.[component.id] ?? ""}
                                  onChange={(event) =>
                                    handleScoreChange(student.id, component.id, event.target.value)
                                  }
                                  placeholder="Nilai"
                                />
                              </TableCell>
                            ))}
                            <TableCell>
                              <span className="font-medium tabular-nums">
                                {studentSummary?.finalScore ?? 0}
                              </span>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">{studentSummary?.grade ?? "-"}</Badge>
                              {studentSummary && studentSummary.missing > 0 ? (
                                <div className="text-xs text-muted-foreground">
                                  {studentSummary.missing} nilai belum diisi
                                </div>
                              ) : null}
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>

                <Separator />

                <div className="grid gap-4 md:grid-cols-3">
                  <Card className="border-dashed">
                    <CardHeader>
                      <CardTitle className="text-base">Checklist sebelum sinkronisasi</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm text-muted-foreground">
                      <p>✓ Semua siswa memiliki minimal satu nilai.</p>
                      <p>✓ Bukti penilaian siap diunggah ketika online.</p>
                      <p>✓ Catatan remedial tercatat pada siswa di bawah ambang batas.</p>
                    </CardContent>
                  </Card>
                  <Card className="border-dashed">
                    <CardHeader>
                      <CardTitle className="text-base">Ambang Remedial</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      <p>Nilai akhir <span className="font-semibold text-foreground">75</span> otomatis ditandai untuk remedial.</p>
                      <p>Rencanakan jadwal tindak lanjut langsung dari dashboard guru.</p>
                    </CardContent>
                  </Card>
                  <Card className="border-dashed">
                    <CardHeader>
                      <CardTitle className="text-base">Sinkronisasi Offline</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      <p>Perubahan disimpan di perangkat dan akan dikirim ketika jaringan kembali.</p>
                      <p>Konflik antar perangkat diatasi dengan mekanisme last-writer-wins.</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
              <CardContent>
                <Button type="submit" className="w-full md:w-auto">
                  Simpan Draft Penilaian
                </Button>
              </CardContent>
            </Card>
          </section>
        </form>
      </Form>
    </div>
  )
}
