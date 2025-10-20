"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { IconChecklist, IconIdBadge2, IconSchool, IconUsersGroup } from "@tabler/icons-react"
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
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

const classSchema = z.object({
  academicYear: z.string().min(1, "Tahun ajaran wajib diisi"),
  gradeLevel: z.string().min(1, "Pilih jenjang"),
  classLabel: z.string().min(2, "Nama kelas minimal 2 karakter"),
  homeroomTeacher: z.string().min(3, "Nama wali kelas wajib diisi"),
  capacity: z.coerce.number({ invalid_type_error: "Masukkan angka" }).min(10, "Minimal 10 kursi"),
})

type ClassFormValues = z.infer<typeof classSchema>

const teacherSchema = z.object({
  teacherName: z.string().min(3, "Nama guru minimal 3 karakter"),
  teacherEmail: z.string().email("Email tidak valid"),
  subjectId: z.string().min(1, "Pilih mapel"),
  classAssignments: z.array(z.string()).min(1, "Pilih minimal satu kelas"),
  status: z.enum(["aktif", "undangan"]),
})

type TeacherFormValues = z.infer<typeof teacherSchema>

const competencySchema = z.object({
  curriculum: z.enum(["Merdeka", "K13", "Custom"]),
  subjectId: z.string().min(1, "Pilih mapel"),
  competencies: z
    .array(
      z.object({
        code: z.string().min(3, "Kode minimal 3 karakter"),
        description: z.string().min(5, "Deskripsi minimal 5 karakter"),
      }),
    )
    .min(1, "Minimal satu kompetensi"),
  notes: z.string().optional(),
})

type CompetencyFormValues = z.infer<typeof competencySchema>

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

const academicYears = [
  { id: "2024-2025", label: "2024/2025" },
  { id: "2025-2026", label: "2025/2026" },
]

const gradeLevels = [
  { id: "vii", label: "VII" },
  { id: "viii", label: "VIII" },
  { id: "ix", label: "IX" },
]

const teacherStatusBadges: Record<TeacherFormValues["status"], { label: string; variant: "default" | "secondary" }> = {
  aktif: { label: "Aktif", variant: "default" },
  undangan: { label: "Undangan Terkirim", variant: "secondary" },
}

const rosterPreview = [
  { name: "Rama Wijaya", nis: "20250101", kelas: "VII-A" },
  { name: "Aisyah Putri", nis: "20250102", kelas: "VIII-B" },
  { name: "Daniel Pratama", nis: "20250103", kelas: "IX-C" },
]

export default function SekolahInputPage() {
  const classForm = useForm<ClassFormValues>({
    resolver: zodResolver(classSchema),
    defaultValues: {
      academicYear: academicYears[0]?.id ?? "2024-2025",
      gradeLevel: gradeLevels[0]?.id ?? "vii",
      classLabel: "VII-A",
      homeroomTeacher: "Dewi Lestari",
      capacity: 32,
    },
  })

  const teacherForm = useForm<TeacherFormValues>({
    resolver: zodResolver(teacherSchema),
    defaultValues: {
      teacherName: "Ahmad Fauzi",
      teacherEmail: "ahmad.fauzi@sekolah.id",
      subjectId: "matematika",
      classAssignments: ["vii-a", "vii-b"],
      status: "undangan",
    },
  })

  const competencyForm = useForm<CompetencyFormValues>({
    resolver: zodResolver(competencySchema),
    defaultValues: {
      curriculum: "Merdeka",
      subjectId: "ipa-terapan",
      competencies: [
        { code: "IPT.3.1", description: "Menganalisis konsep energi terbarukan" },
        { code: "IPT.3.2", description: "Menyusun laporan eksperimen energi" },
      ],
      notes: "Sinkronkan dengan CP terbaru dari Kemendikbud.",
    },
  })

  const { fields, append, remove } = useFieldArray({
    control: competencyForm.control,
    name: "competencies",
  })

  const [activeTab, setActiveTab] = useState("kelas")

  const teacherSummary = useMemo(
    () =>
      teacherForm.watch("classAssignments").map((classId) => classes.find((item) => item.id === classId)?.label ?? classId),
    [teacherForm],
  )

  const handleClassSubmit = (values: ClassFormValues) => {
    console.log("Class draft", values)
  }

  const handleTeacherSubmit = (values: TeacherFormValues) => {
    console.log("Teacher payload", values)
  }

  const handleCompetencySubmit = (values: CompetencyFormValues) => {
    console.log("Competency mapping", values)
  }

  return (
    <div className="flex flex-1 flex-col gap-6 py-6">
      <header className="px-4 lg:px-6">
        <h1 className="text-2xl font-semibold">Input Data Sekolah</h1>
        <p className="text-sm text-muted-foreground">
          Kelola kelas, penugasan guru, dan kurikulum sekolah dalam satu tempat sebelum distribusi ke seluruh tenant.
        </p>
      </header>

      <section className="px-4 lg:px-6">
        <Card>
          <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Ringkasan Data Aktif</CardTitle>
              <CardDescription>Pastikan onboarding sekolah selesai sebelum periode penilaian dimulai.</CardDescription>
            </div>
            <Button asChild variant="outline">
              <Link href="/dashboard/sekolah/import">Impor Roster Excel</Link>
            </Button>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <IconSchool className="size-5 text-primary" />
                <Badge variant="outline">2024/2025</Badge>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">Kelas aktif</p>
              <p className="text-2xl font-semibold">54</p>
            </div>
            <div className="rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <IconUsersGroup className="size-5 text-primary" />
                <Badge variant="outline">1.245 siswa</Badge>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">Rasio siswa/kelas</p>
              <p className="text-2xl font-semibold">23:1</p>
            </div>
            <div className="rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <IconIdBadge2 className="size-5 text-primary" />
                <Badge variant="outline">86 guru</Badge>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">Guru onboarding</p>
              <p className="text-2xl font-semibold">74%</p>
            </div>
            <div className="rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <IconChecklist className="size-5 text-primary" />
                <Badge variant="outline">9 modul</Badge>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">Kurikulum terkonfigurasi</p>
              <p className="text-2xl font-semibold">CP lengkap</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="px-4 lg:px-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="kelas">Kelas</TabsTrigger>
            <TabsTrigger value="guru">Guru</TabsTrigger>
            <TabsTrigger value="kurikulum">Kurikulum</TabsTrigger>
          </TabsList>

          <TabsContent value="kelas">
            <Form {...classForm}>
              <form onSubmit={classForm.handleSubmit(handleClassSubmit)} className="mt-4 flex flex-col gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Tambah / Sunting Kelas</CardTitle>
                    <CardDescription>Sesuaikan tahun ajaran, wali kelas, dan kapasitas kursi.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-6 md:grid-cols-2">
                    <FormField
                      control={classForm.control}
                      name="academicYear"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tahun Ajaran</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih tahun ajaran" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {academicYears.map((year) => (
                                <SelectItem key={year.id} value={year.id}>
                                  {year.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={classForm.control}
                      name="gradeLevel"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Jenjang</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih jenjang" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {gradeLevels.map((level) => (
                                <SelectItem key={level.id} value={level.id}>
                                  {level.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={classForm.control}
                      name="classLabel"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nama Kelas</FormLabel>
                          <FormControl>
                            <Input placeholder="Mis. VII-A" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={classForm.control}
                      name="homeroomTeacher"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Wali Kelas</FormLabel>
                          <FormControl>
                            <Input placeholder="Nama wali kelas" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={classForm.control}
                      name="capacity"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Kapasitas Kursi</FormLabel>
                          <FormControl>
                            <Input type="number" min={10} max={40} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                  <CardContent>
                    <Button type="submit" className="w-full md:w-auto">
                      Simpan Kelas
                    </Button>
                  </CardContent>
                </Card>
              </form>
            </Form>
          </TabsContent>

          <TabsContent value="guru">
            <Form {...teacherForm}>
              <form onSubmit={teacherForm.handleSubmit(handleTeacherSubmit)} className="mt-4 flex flex-col gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Penugasan Guru</CardTitle>
                    <CardDescription>Kelola distribusi guru ke kelas dan status undangan akun.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-6 md:grid-cols-2">
                    <FormField
                      control={teacherForm.control}
                      name="teacherName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nama Guru</FormLabel>
                          <FormControl>
                            <Input placeholder="Nama lengkap" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={teacherForm.control}
                      name="teacherEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Guru</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="nama@sekolah.id" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={teacherForm.control}
                      name="subjectId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Mapel Utama</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih mapel" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {subjects.map((subject) => (
                                <SelectItem key={subject.id} value={subject.id}>
                                  {subject.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={teacherForm.control}
                      name="status"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Status</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih status" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="aktif">Aktif</SelectItem>
                              <SelectItem value="undangan">Undangan terkirim</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={teacherForm.control}
                      name="classAssignments"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Kelas yang Diampu</FormLabel>
                          <div className="grid gap-3 md:grid-cols-2">
                            {classes.map((kelas) => {
                              const isChecked = field.value?.includes(kelas.id)
                              return (
                                <label key={kelas.id} className="flex cursor-pointer items-center justify-between rounded-lg border p-3">
                                  <div>
                                    <p className="font-medium">{kelas.label}</p>
                                    <p className="text-xs text-muted-foreground">{kelas.label.includes("IX") ? "Fokus AKM" : "Program reguler"}</p>
                                  </div>
                                  <Checkbox
                                    checked={isChecked}
                                    onCheckedChange={(checked) => {
                                      const next = checked === true
                                      if (next) {
                                        field.onChange([...(field.value ?? []), kelas.id])
                                      } else {
                                        field.onChange(field.value?.filter((value) => value !== kelas.id) ?? [])
                                      }
                                    }}
                                  />
                                </label>
                              )
                            })}
                          </div>
                          <FormMessage />
                          {teacherSummary.length > 0 ? (
                            <p className="mt-2 text-xs text-muted-foreground">
                              Penugasan aktif: {teacherSummary.join(", ")}
                            </p>
                          ) : null}
                        </FormItem>
                      )}
                    />
                  </CardContent>
                  <CardContent>
                    <Button type="submit" className="w-full md:w-auto">
                      Simpan Penugasan
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Daftar Guru Terkini</CardTitle>
                    <CardDescription>Cuplikan status undangan akun.</CardDescription>
                  </CardHeader>
                  <CardContent className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Guru</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Mapel</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Siti Rahma</TableCell>
                          <TableCell>siti.rahma@sekolah.id</TableCell>
                          <TableCell>Bahasa Indonesia</TableCell>
                          <TableCell>
                            <Badge variant={teacherStatusBadges.aktif.variant}>
                              {teacherStatusBadges.aktif.label}
                            </Badge>
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Budi Santoso</TableCell>
                          <TableCell>budi.santoso@sekolah.id</TableCell>
                          <TableCell>IPA Terapan</TableCell>
                          <TableCell>
                            <Badge variant={teacherStatusBadges.undangan.variant}>
                              {teacherStatusBadges.undangan.label}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </form>
            </Form>
          </TabsContent>

          <TabsContent value="kurikulum">
            <Form {...competencyForm}>
              <form onSubmit={competencyForm.handleSubmit(handleCompetencySubmit)} className="mt-4 flex flex-col gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Kompetensi Per Mapel</CardTitle>
                    <CardDescription>Atur CP/TP/KD agar sinkron dengan penilaian guru.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-6 md:grid-cols-2">
                    <FormField
                      control={competencyForm.control}
                      name="curriculum"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Kurikulum</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih kurikulum" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Merdeka">Kurikulum Merdeka</SelectItem>
                              <SelectItem value="K13">Kurikulum 2013</SelectItem>
                              <SelectItem value="Custom">Custom Sekolah</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={competencyForm.control}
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
                              {subjects.map((subject) => (
                                <SelectItem key={subject.id} value={subject.id}>
                                  {subject.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="md:col-span-2 space-y-4">
                      <Label>Kompetensi</Label>
                      <div className="space-y-3">
                        {fields.map((field, index) => (
                          <div key={field.id} className="grid gap-3 rounded-lg border p-4 md:grid-cols-[160px_1fr_auto]">
                            <FormField
                              control={competencyForm.control}
                              name={`competencies.${index}.code` as const}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-xs uppercase tracking-wide text-muted-foreground">Kode</FormLabel>
                                  <FormControl>
                                    <Input placeholder="Mis. IPT.3.1" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={competencyForm.control}
                              name={`competencies.${index}.description` as const}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-xs uppercase tracking-wide text-muted-foreground">Deskripsi</FormLabel>
                                  <FormControl>
                                    <Textarea rows={2} placeholder="Deskripsikan capaian pembelajaran" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <div className="flex items-start justify-end">
                              {fields.length > 1 ? (
                                <Button type="button" variant="ghost" size="sm" onClick={() => remove(index)}>
                                  Hapus
                                </Button>
                              ) : null}
                            </div>
                          </div>
                        ))}
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() =>
                          append({ code: `CP.${String(fields.length + 1).padStart(2, "0")}`, description: "Kompetensi baru" })
                        }
                      >
                        Tambah Kompetensi
                      </Button>
                    </div>

                    <FormField
                      control={competencyForm.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Catatan Implementasi</FormLabel>
                          <FormControl>
                            <Textarea rows={3} placeholder="Mis. Sinkronkan dengan modul ajar guru penggerak." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                  <CardContent>
                    <Button type="submit" className="w-full md:w-auto">
                      Simpan Kompetensi
                    </Button>
                  </CardContent>
                </Card>
              </form>
            </Form>
          </TabsContent>
        </Tabs>
      </section>

      <section className="px-4 lg:px-6 pb-8">
        <Card className="border-dashed">
          <CardHeader>
            <CardTitle>Pratinjau Roster</CardTitle>
            <CardDescription>Data hasil input manual akan tersinkron ke Supabase dan bisa diimpor ulang kapan saja.</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama</TableHead>
                  <TableHead>NIS</TableHead>
                  <TableHead>Kelas</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rosterPreview.map((row) => (
                  <TableRow key={row.nis}>
                    <TableCell className="font-medium">{row.name}</TableCell>
                    <TableCell>{row.nis}</TableCell>
                    <TableCell>{row.kelas}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
