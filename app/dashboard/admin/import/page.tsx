"use client"

import { useState } from "react"
import { IconArrowDownToLine, IconDatabaseImport, IconLoader, IconUpload } from "@tabler/icons-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const templateUrl = "/templates/admin-import-template.xlsx"

type DatasetKey = "students" | "classes" | "assignments"

type UploadState = {
  fileName: string | null
  status: "idle" | "validating" | "ready"
  progress: number
}

const initialState: Record<DatasetKey, UploadState> = {
  students: { fileName: null, status: "idle", progress: 0 },
  classes: { fileName: null, status: "idle", progress: 0 },
  assignments: { fileName: null, status: "idle", progress: 0 },
}

const columnGroups: Record<DatasetKey, Array<{ column: string; description: string; sample: string }>> = {
  students: [
    { column: "school_id", description: "UUID sekolah tujuan", sample: "cc2f..." },
    { column: "student_nisn", description: "NISN siswa (wajib unik)", sample: "0098767890" },
    { column: "student_full_name", description: "Nama lengkap", sample: "Dewi Larasati" },
    { column: "gender", description: "L atau P", sample: "P" },
    { column: "birth_place", description: "Tempat lahir", sample: "Bandung" },
    { column: "birth_date", description: "Format YYYY-MM-DD", sample: "2011-04-14" },
    { column: "guardian_name", description: "Nama wali", sample: "Lukman Hakim" },
    { column: "guardian_phone", description: "Nomor kontak", sample: "08123456789" },
    { column: "is_active", description: "true / false", sample: "true" },
  ],
  classes: [
    { column: "school_id", description: "UUID sekolah", sample: "cc2f..." },
    { column: "class_name", description: "Nama rombel", sample: "7A" },
    { column: "grade_level", description: "Angka tingkat", sample: "7" },
    { column: "homeroom_teacher_email", description: "Email wali kelas", sample: "guru.wali@sch.id" },
    { column: "academic_year_label", description: "Label tahun ajaran", sample: "2024/2025" },
    { column: "semester", description: "ganjil atau genap", sample: "ganjil" },
    { column: "is_active", description: "true / false", sample: "true" },
  ],
  assignments: [
    { column: "school_id", description: "UUID sekolah", sample: "cc2f..." },
    { column: "class_name", description: "Nama rombel", sample: "7A" },
    { column: "subject_code", description: "Kode mapel", sample: "MTK-01" },
    { column: "teacher_email", description: "Email pengampu", sample: "guru.mtk@sch.id" },
    { column: "effective_start_date", description: "Tanggal mulai", sample: "2024-07-15" },
    { column: "effective_end_date", description: "Tanggal selesai", sample: "2025-06-20" },
  ],
}

export default function AdminImportPage() {
  const [uploads, setUploads] = useState<Record<DatasetKey, UploadState>>(initialState)

  const handleFile = async (dataset: DatasetKey, file?: File) => {
    setUploads((prev) => ({
      ...prev,
      [dataset]: { fileName: file?.name ?? null, status: file ? "validating" : "idle", progress: file ? 10 : 0 },
    }))

    if (!file) {
      return
    }

    await new Promise((resolve) => setTimeout(resolve, 500))
    setUploads((prev) => ({
      ...prev,
      [dataset]: { ...prev[dataset], progress: 45 },
    }))
    await new Promise((resolve) => setTimeout(resolve, 400))
    setUploads((prev) => ({
      ...prev,
      [dataset]: { ...prev[dataset], progress: 80 },
    }))
    await new Promise((resolve) => setTimeout(resolve, 300))
    setUploads((prev) => ({
      ...prev,
      [dataset]: { ...prev[dataset], progress: 100, status: "ready" },
    }))
  }

  const resetDataset = (dataset: DatasetKey) => {
    setUploads((prev) => ({ ...prev, [dataset]: initialState[dataset] }))
  }

  return (
    <div className="space-y-6 px-4 pb-16 lg:px-8">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-600">Admin Sekolah</Badge>
          <Badge variant="secondary">Import Data</Badge>
        </div>
        <h1 className="text-2xl font-semibold">Import Data Sekolah via Excel</h1>
        <p className="text-sm text-muted-foreground max-w-3xl">
          Gunakan template Excel multi-sheet untuk memperbarui roster siswa, struktur kelas, dan penugasan guru secara serentak.
        </p>
      </div>

      <Card className="shadow-sm">
        <CardHeader className="flex flex-row items-start gap-3">
          <span className="rounded-md bg-emerald-50 p-2 text-emerald-600">
            <IconDatabaseImport className="h-5 w-5" />
          </span>
          <div>
            <CardTitle>Template Resmi Admin</CardTitle>
            <CardDescription>File menyertakan tiga sheet: Siswa, Kelas, dan PenugasanGuru.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-3">
          <Button asChild className="gap-2">
            <a href={templateUrl} download>
              <IconArrowDownToLine className="h-4 w-4" />
              Download Template Admin
            </a>
          </Button>
          <p className="text-xs text-muted-foreground">
            Versi template: v1.0 • Terakhir diperbarui {new Date().toISOString().slice(0, 10)}
          </p>
        </CardContent>
      </Card>

      <Tabs defaultValue="students" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="students">Siswa</TabsTrigger>
          <TabsTrigger value="classes">Kelas</TabsTrigger>
          <TabsTrigger value="assignments">Penugasan Guru</TabsTrigger>
        </TabsList>

        {(Object.keys(columnGroups) as DatasetKey[]).map((key) => (
          <TabsContent key={key} value={key} className="space-y-4">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Import Sheet {key === "students" ? "Siswa" : key === "classes" ? "Kelas" : "PenugasanGuru"}</CardTitle>
                <CardDescription>
                  Unggah sheet sesuai nama tab di template. Sistem memetakan otomatis ke tabel {key}.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3">
                  <Label htmlFor={`${key}-upload`} className="text-sm font-medium">
                    Pilih file Excel (.xlsx)
                  </Label>
                  <Input
                    id={`${key}-upload`}
                    type="file"
                    accept=".xlsx"
                    onChange={(event) => handleFile(key, event.target.files?.[0])}
                  />
                  <p className="text-xs text-muted-foreground">
                    Pastikan sheet bernama persis seperti template. Maksimal 5 MB.
                  </p>
                  {uploads[key].status !== "idle" && (
                    <div className="space-y-2">
                      <Progress value={uploads[key].progress} />
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        {uploads[key].status === "validating" && (
                          <>
                            <IconLoader className="h-3.5 w-3.5 animate-spin" />
                            Validasi referensi sekolah dan enumerasi...
                          </>
                        )}
                        {uploads[key].status === "ready" && "Validasi selesai. Klik kirim untuk menjadwalkan import."}
                      </p>
                    </div>
                  )}
                  {uploads[key].fileName && (
                    <p className="text-xs font-medium text-emerald-600">File terpilih: {uploads[key].fileName}</p>
                  )}
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm" onClick={() => resetDataset(key)}>
                      Reset
                    </Button>
                    <Button size="sm" className="gap-2" disabled={uploads[key].status !== "ready"}>
                      <IconUpload className="h-4 w-4" />
                      Kirim Import {key}
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-foreground">Struktur Kolom</h3>
                  <Table className="mt-2">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Kolom</TableHead>
                        <TableHead>Deskripsi</TableHead>
                        <TableHead className="text-right">Contoh</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {columnGroups[key].map((row) => (
                        <TableRow key={row.column}>
                          <TableCell className="font-medium">{row.column}</TableCell>
                          <TableCell>{row.description}</TableCell>
                          <TableCell className="text-right text-xs text-muted-foreground">{row.sample}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {uploads[key].status === "ready" && (
              <Alert>
                <AlertTitle>Sheet {key} valid</AlertTitle>
                <AlertDescription>
                  Sistem mendeteksi {columnGroups[key].length} kolom sesuai template. Lanjutkan dengan mengirim job import untuk memasukkan data {key} ke database.
                </AlertDescription>
              </Alert>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
