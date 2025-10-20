"use client"

import { useState } from "react"
import Link from "next/link"
import { IconCloudUpload, IconDownload, IconInfoCircle, IconNotes } from "@tabler/icons-react"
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
  classId: z.string().min(1, "Pilih kelas tujuan"),
  subjectId: z.string().min(1, "Pilih mapel"),
  importMode: z.enum(["replace", "append"]),
  sheetName: z.string().min(1, "Nama sheet wajib diisi"),
  notes: z.string().optional(),
  file: z
    .instanceof(File, { message: "File Excel wajib diunggah" })
    .refine((file) => file.type.includes("sheet") || file.name.endsWith(".xlsx"), {
      message: "Gunakan file Excel (.xlsx)",
    }),
})

type ImportFormValues = z.infer<typeof importSchema>

const classes = [
  { id: "vii-a", label: "VII-A" },
  { id: "viii-b", label: "VIII-B" },
  { id: "ix-c", label: "IX-C" },
]

const subjects = [
  { id: "matematika", label: "Matematika" },
  { id: "ipa-terapan", label: "IPA Terapan" },
  { id: "bahasa-indonesia", label: "Bahasa Indonesia" },
]

const mappingPreview = [
  { column: "student_identifier", mappedTo: "NIS", requirement: "Wajib" },
  { column: "student_name", mappedTo: "Nama Lengkap", requirement: "Wajib" },
  { column: "assessment_component", mappedTo: "Komponen (Observasi/Produk/Presentasi)", requirement: "Wajib" },
  { column: "score", mappedTo: "Nilai", requirement: "Wajib" },
  { column: "evidence_url", mappedTo: "Tautan Bukti", requirement: "Opsional" },
]

export default function GuruImportPage() {
  const [fileName, setFileName] = useState<string | null>(null)
  const form = useForm<ImportFormValues>({
    resolver: zodResolver(importSchema),
    defaultValues: {
      classId: "vii-a",
      subjectId: "matematika",
      importMode: "append",
      sheetName: "Penilaian",
    },
  })

  const onSubmit = (values: ImportFormValues) => {
    console.log("Import payload", values)
  }

  return (
    <div className="flex flex-1 flex-col gap-6 py-6">
      <header className="px-4 lg:px-6">
        <h1 className="text-2xl font-semibold">Impor Penilaian Guru</h1>
        <p className="text-sm text-muted-foreground">
          Gunakan template Excel resmi RaportSiswa untuk mengunggah nilai secara massal dan menjaga struktur kompetensi.
        </p>
      </header>

      <section className="px-4 lg:px-6">
        <Card>
          <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Langkah Cepat</CardTitle>
              <CardDescription>Siapkan data, cocokkan kolom, lalu jalankan impor.</CardDescription>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/dashboard/guru/input">Input Manual</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/templates/guru-penilaian-template.xlsx" download>
                  <IconDownload className="mr-2 size-4" /> Unduh Template Excel
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-3 rounded-lg border p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <IconNotes className="size-4 text-primary" />
                Siapkan file
              </div>
              <p className="text-sm text-muted-foreground">
                Gunakan sheet <span className="font-semibold text-foreground">Penilaian</span> dari template dan lengkapi nilai, kompetensi, serta bukti penilaian (opsional).
              </p>
            </div>
            <div className="space-y-3 rounded-lg border p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <IconInfoCircle className="size-4 text-primary" />
                Validasi
              </div>
              <p className="text-sm text-muted-foreground">
                Sistem akan mengecek skala nilai, bobot komponen, dan siswa yang belum terdaftar di roster aktif.
              </p>
            </div>
            <div className="space-y-3 rounded-lg border p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <IconCloudUpload className="size-4 text-primary" />
                Sinkronisasi
              </div>
              <p className="text-sm text-muted-foreground">
                Ketika jaringan tersedia, seluruh data otomatis dikirim ke Supabase dengan audit trail per baris.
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
                <CardTitle>Informasi Impor</CardTitle>
                <CardDescription>Lengkapi detail kelas dan cara penggabungan data.</CardDescription>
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
                  name="importMode"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Metode Penggabungan</FormLabel>
                      <FormControl>
                        <RadioGroup className="grid gap-4 md:grid-cols-2" value={field.value} onValueChange={field.onChange}>
                          <FormItem className="flex flex-col gap-2 rounded-lg border p-4">
                            <FormControl>
                              <RadioGroupItem value="append" />
                            </FormControl>
                            <div>
                              <FormLabel className="text-base">Tambahkan nilai baru</FormLabel>
                              <p className="text-sm text-muted-foreground">
                                Data baru akan ditambahkan dan nilai yang sama (berdasarkan komponen) diperbarui.
                              </p>
                            </div>
                          </FormItem>
                          <FormItem className="flex flex-col gap-2 rounded-lg border p-4">
                            <FormControl>
                              <RadioGroupItem value="replace" />
                            </FormControl>
                            <div>
                              <FormLabel className="text-base">Gantikan seluruh nilai</FormLabel>
                              <p className="text-sm text-muted-foreground">
                                Cocok untuk mengunggah ulang nilai final ketika terjadi koreksi massal.
                              </p>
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
                  name="sheetName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nama Sheet</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: Penilaian" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Catatan untuk tim kurikulum (opsional)</FormLabel>
                      <FormControl>
                        <Textarea rows={3} placeholder="Mis. Sertakan bukti foto proyek di folder drive kelas." {...field} />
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
                      <FormLabel>File Excel Penilaian</FormLabel>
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
                <CardTitle>Pratinjau Mapping Kolom</CardTitle>
                <CardDescription>Kolom pada template sudah disejajarkan dengan struktur data Supabase.</CardDescription>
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
                      {mappingPreview.map((row) => (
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
                      <CardTitle className="text-base">Validasi Otomatis</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      <p>Nilai di luar skala 0-100 akan ditandai sebagai error dan harus dikoreksi sebelum sinkron.</p>
                    </CardContent>
                  </Card>
                  <Card className="border-dashed">
                    <CardHeader>
                      <CardTitle className="text-base">Kompetensi Ganda</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      <p>Gunakan tanda koma untuk mengisi lebih dari satu kompetensi (mis. MTK.3.2, MTK.4.1).</p>
                    </CardContent>
                  </Card>
                  <Card className="border-dashed">
                    <CardHeader>
                      <CardTitle className="text-base">Audit Trail</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      <p>Setiap baris impor diberi jejak waktu dan ID perangkat untuk kepatuhan offline-first.</p>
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
    </div>
  )
}
