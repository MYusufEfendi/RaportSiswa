"use client"

import { useState } from "react"
import Link from "next/link"
import { IconCloudUpload, IconDownload, IconListDetails, IconUsersGroup } from "@tabler/icons-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"

const importSchema = z.object({
  target: z.enum(["students", "teachers", "classes"]),
  academicYear: z.string().min(1, "Tahun ajaran wajib"),
  sheetName: z.string().min(1, "Nama sheet wajib diisi"),
  duplicatePolicy: z.enum(["skip", "overwrite"]),
  notes: z.string().optional(),
  file: z
    .instanceof(File, { message: "File Excel wajib diunggah" })
    .refine((file) => file.type.includes("sheet") || file.name.endsWith(".xlsx"), {
      message: "Gunakan file Excel (.xlsx)",
    }),
})

type ImportFormValues = z.infer<typeof importSchema>

const academicYears = [
  { id: "2024-2025", label: "2024/2025" },
  { id: "2025-2026", label: "2025/2026" },
]

const mappingConfig: Record<ImportFormValues["target"], { title: string; rows: { column: string; mappedTo: string; requirement: string }[] }> = {
  students: {
    title: "Roster Siswa",
    rows: [
      { column: "student_identifier", mappedTo: "NIS", requirement: "Wajib" },
      { column: "full_name", mappedTo: "Nama Lengkap", requirement: "Wajib" },
      { column: "gender", mappedTo: "Jenis Kelamin", requirement: "Wajib" },
      { column: "class_code", mappedTo: "Kelas", requirement: "Wajib" },
      { column: "guardian_phone", mappedTo: "Kontak Wali", requirement: "Opsional" },
    ],
  },
  teachers: {
    title: "Daftar Guru",
    rows: [
      { column: "teacher_email", mappedTo: "Email", requirement: "Wajib" },
      { column: "teacher_name", mappedTo: "Nama Guru", requirement: "Wajib" },
      { column: "subject_code", mappedTo: "Mata Pelajaran", requirement: "Wajib" },
      { column: "role", mappedTo: "Peran (guru/wali)", requirement: "Wajib" },
      { column: "phone", mappedTo: "Kontak", requirement: "Opsional" },
    ],
  },
  classes: {
    title: "Pengaturan Kelas",
    rows: [
      { column: "class_code", mappedTo: "Kode Kelas", requirement: "Wajib" },
      { column: "grade_level", mappedTo: "Jenjang", requirement: "Wajib" },
      { column: "homeroom_teacher_email", mappedTo: "Email Wali", requirement: "Opsional" },
      { column: "capacity", mappedTo: "Kapasitas", requirement: "Opsional" },
      { column: "program", mappedTo: "Program/Kurikulum", requirement: "Opsional" },
    ],
  },
}

const recentImports = [
  { name: "Roster Semester Genap", type: "students", status: "Selesai", records: 1245, updatedAt: "10 Mar 2025" },
  { name: "Onboarding Guru Gelombang 3", type: "teachers", status: "Dalam proses", records: 54, updatedAt: "Sedang memvalidasi" },
  { name: "Kelas Ekstrakurikuler", type: "classes", status: "Gagal", records: 12, updatedAt: "Kode kelas duplikat" },
]

export default function SekolahImportPage() {
  const [fileName, setFileName] = useState<string | null>(null)
  const form = useForm<ImportFormValues>({
    resolver: zodResolver(importSchema),
    defaultValues: {
      target: "students",
      academicYear: academicYears[0]?.id ?? "2024-2025",
      sheetName: "Roster",
      duplicatePolicy: "skip",
    },
  })

  const onSubmit = (values: ImportFormValues) => {
    console.log("School import payload", values)
  }

  const selectedTarget = form.watch("target")
  const mapping = mappingConfig[selectedTarget]

  return (
    <div className="flex flex-1 flex-col gap-6 py-6">
      <header className="px-4 lg:px-6">
        <h1 className="text-2xl font-semibold">Impor Data Sekolah</h1>
        <p className="text-sm text-muted-foreground">
          Unggah roster siswa, guru, atau kelas dengan template Excel agar sinkron dengan dashboard RaportSiswa.
        </p>
      </header>

      <section className="px-4 lg:px-6">
        <Card>
          <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Template Resmi</CardTitle>
              <CardDescription>Gunakan template sesuai target data untuk menghindari error validasi.</CardDescription>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline">
                <Link href="/templates/sekolah-roster-template.xlsx" download>
                  <IconDownload className="mr-2 size-4" /> Template Roster
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/templates/sekolah-guru-template.xlsx" download>
                  <IconDownload className="mr-2 size-4" /> Template Guru
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/templates/sekolah-kelas-template.xlsx" download>
                  <IconDownload className="mr-2 size-4" /> Template Kelas
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-3 rounded-lg border p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <IconCloudUpload className="size-4 text-primary" />
                Offline-first
              </div>
              <p className="text-sm text-muted-foreground">
                Proses impor dapat dimulai tanpa internet. Data akan tersimpan lokal dan dikirim ketika perangkat kembali online.
              </p>
            </div>
            <div className="space-y-3 rounded-lg border p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <IconUsersGroup className="size-4 text-primary" />
                Auto mapping akun
              </div>
              <p className="text-sm text-muted-foreground">
                Email guru dan NIS siswa otomatis dibuatkan akun dengan kebijakan RLS sesuai sekolah tenant.
              </p>
            </div>
            <div className="space-y-3 rounded-lg border p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <IconListDetails className="size-4 text-primary" />
                Audit per baris
              </div>
              <p className="text-sm text-muted-foreground">
                Audit log menyimpan siapa mengunggah, kapan, dan perangkat apa untuk keperluan kepatuhan sekolah.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6">
          <section className="px-4 lg:px-6">
            <Card>
              <CardHeader>
                <CardTitle>Detail Impor</CardTitle>
                <CardDescription>Sesuaikan target data dan perlakuan terhadap duplikasi.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="target"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Target Data</FormLabel>
                      <FormControl>
                        <RadioGroup className="grid gap-4 md:grid-cols-3" value={field.value} onValueChange={field.onChange}>
                          <FormItem className="flex flex-col gap-2 rounded-lg border p-4">
                            <FormControl>
                              <RadioGroupItem value="students" />
                            </FormControl>
                            <div>
                              <FormLabel className="text-base">Roster Siswa</FormLabel>
                              <p className="text-sm text-muted-foreground">Kolom wajib: NIS, Nama, Kelas.</p>
                            </div>
                          </FormItem>
                          <FormItem className="flex flex-col gap-2 rounded-lg border p-4">
                            <FormControl>
                              <RadioGroupItem value="teachers" />
                            </FormControl>
                            <div>
                              <FormLabel className="text-base">Guru & Staf</FormLabel>
                              <p className="text-sm text-muted-foreground">Email wajib untuk aktivasi akun.</p>
                            </div>
                          </FormItem>
                          <FormItem className="flex flex-col gap-2 rounded-lg border p-4">
                            <FormControl>
                              <RadioGroupItem value="classes" />
                            </FormControl>
                            <div>
                              <FormLabel className="text-base">Pengaturan Kelas</FormLabel>
                              <p className="text-sm text-muted-foreground">Termasuk jenjang, kapasitas, dan wali kelas.</p>
                            </div>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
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
                  control={form.control}
                  name="sheetName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nama Sheet</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: Roster" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="duplicatePolicy"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Jika Ada Duplikasi</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih kebijakan" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="skip">Lewati baris duplikat</SelectItem>
                          <SelectItem value="overwrite">Timpa dengan data baru</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Catatan Implementasi</FormLabel>
                      <FormControl>
                        <Textarea rows={3} placeholder="Mis. Data siswa pindahan ditandai pada kolom catatan." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="file"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>File Excel</FormLabel>
                      <FormControl>
                        <Input
                          type="file"
                          accept=".xlsx"
                          onChange={(event) => {
                            const file = event.target.files?.[0]
                            field.onChange(file)
                            setFileName(file?.name ?? null)
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                      {fileName ? (
                        <p className="text-xs text-muted-foreground">File dipilih: {fileName}</p>
                      ) : null}
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </section>

          <section className="px-4 lg:px-6">
            <Card>
              <CardHeader>
                <CardTitle>{mapping.title}</CardTitle>
                <CardDescription>Pastikan setiap kolom sudah sesuai sebelum menjalankan impor.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Kolom Template</TableHead>
                        <TableHead>Dipetakan ke</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mapping.rows.map((row) => (
                        <TableRow key={row.column}>
                          <TableCell className="font-medium">{row.column}</TableCell>
                          <TableCell>{row.mappedTo}</TableCell>
                          <TableCell>
                            <Badge variant={row.requirement === "Wajib" ? "default" : "outline"}>{row.requirement}</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <Separator />

                <div className="grid gap-4 md:grid-cols-3">
                  <Card className="border-dashed">
                    <CardHeader>
                      <CardTitle className="text-base">Validasi Identitas</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      <p>NIS atau email duplikat akan ditandai untuk ditinjau sebelum tersimpan ke database.</p>
                    </CardContent>
                  </Card>
                  <Card className="border-dashed">
                    <CardHeader>
                      <CardTitle className="text-base">Sinkronisasi Tahun Ajaran</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      <p>Pastikan sheet sesuai dengan tahun ajaran aktif agar historis kelas tidak bercampur.</p>
                    </CardContent>
                  </Card>
                  <Card className="border-dashed">
                    <CardHeader>
                      <CardTitle className="text-base">Rollback Aman</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      <p>Setiap impor bisa dibatalkan dalam 24 jam dan akan memulihkan data sebelumnya.</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
              <CardContent>
                <Button type="submit" className="w-full md:w-auto">
                  Jalankan Impor
                </Button>
              </CardContent>
            </Card>
          </section>
        </form>
      </Form>

      <section className="px-4 lg:px-6 pb-8">
        <Card>
          <CardHeader>
            <CardTitle>Riwayat Impor</CardTitle>
            <CardDescription>Pantau status proses dan tindak lanjuti error yang perlu koreksi.</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Job</TableHead>
                  <TableHead>Jenis</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Jumlah Baris</TableHead>
                  <TableHead>Pembaruan Terakhir</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentImports.map((job) => (
                  <TableRow key={job.name}>
                    <TableCell className="font-medium">{job.name}</TableCell>
                    <TableCell className="capitalize">{job.type}</TableCell>
                    <TableCell>
                      <Badge variant={job.status === "Gagal" ? "destructive" : job.status === "Selesai" ? "default" : "secondary"}>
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
      </section>
    </div>
  )
}
