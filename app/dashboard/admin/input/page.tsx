"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

type SubmissionState<T> = {
  success: boolean
  payload: T
} | null

const studentSchema = z.object({
  schoolId: z.string().min(1, "ID sekolah wajib diisi"),
  nisn: z.string().min(10, "NISN minimal 10 digit"),
  fullName: z.string().min(1, "Nama siswa wajib diisi"),
  gender: z.enum(["L", "P"]),
  birthPlace: z.string().min(1, "Tempat lahir wajib diisi"),
  birthDate: z.string().min(1, "Tanggal lahir wajib diisi"),
  guardianName: z.string().min(1, "Nama wali wajib diisi"),
  guardianPhone: z.string().min(8, "Nomor telepon minimal 8 digit"),
  notes: z.string().max(255, "Catatan maksimal 255 karakter").optional(),
})

type StudentFormValues = z.infer<typeof studentSchema>

const classSchema = z.object({
  schoolId: z.string().min(1, "ID sekolah wajib diisi"),
  academicYearLabel: z.string().min(1, "Tahun ajaran wajib diisi"),
  semester: z.enum(["ganjil", "genap"]),
  className: z.string().min(1, "Nama kelas wajib diisi"),
  gradeLevel: z.coerce.number().min(1).max(12),
  homeroomTeacherEmail: z.string().email("Format email tidak valid"),
})

type ClassFormValues = z.infer<typeof classSchema>

const assignmentSchema = z.object({
  schoolId: z.string().min(1, "ID sekolah wajib diisi"),
  className: z.string().min(1, "Nama kelas wajib diisi"),
  subjectCode: z.string().min(1, "Kode mapel wajib diisi"),
  teacherEmail: z.string().email("Format email tidak valid"),
  effectiveStart: z.string().min(1, "Tanggal mulai wajib diisi"),
  effectiveEnd: z.string().min(1, "Tanggal selesai wajib diisi"),
  weeklyHours: z.coerce.number().min(1, "Minimal 1 JP"),
})

type AssignmentFormValues = z.infer<typeof assignmentSchema>

function StudentForm({ onSubmitted }: { onSubmitted: (payload: StudentFormValues) => void }) {
  const form = useForm<StudentFormValues>({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      schoolId: "SCH-001",
      nisn: "0098767890",
      fullName: "Dewi Larasati",
      gender: "P",
      birthPlace: "Bandung",
      birthDate: "2011-04-14",
      guardianName: "Lukman Hakim",
      guardianPhone: "08123456789",
      notes: "",
    },
  })

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Tambah Siswa</CardTitle>
        <CardDescription>Lengkapi data siswa baru untuk roster kelas.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmitted)}>
            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="schoolId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ID Sekolah</FormLabel>
                    <FormControl>
                      <Input placeholder="UUID sekolah" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="nisn"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>NISN</FormLabel>
                    <FormControl>
                      <Input placeholder="10 digit" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nama Lengkap</FormLabel>
                    <FormControl>
                      <Input placeholder="Nama siswa" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Jenis Kelamin</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="L">Laki-laki</SelectItem>
                        <SelectItem value="P">Perempuan</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="birthPlace"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tempat Lahir</FormLabel>
                    <FormControl>
                      <Input placeholder="Kota" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="birthDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tanggal Lahir</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="guardianName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nama Wali</FormLabel>
                    <FormControl>
                      <Input placeholder="Nama wali" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="guardianPhone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nomor Wali</FormLabel>
                    <FormControl>
                      <Input placeholder="08xxxxxxxx" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Catatan (opsional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Alergi, kebutuhan khusus, dsb." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => form.reset()}>
                Reset
              </Button>
              <Button type="submit">Simpan Siswa</Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}

function ClassForm({ onSubmitted }: { onSubmitted: (payload: ClassFormValues) => void }) {
  const form = useForm<ClassFormValues>({
    resolver: zodResolver(classSchema),
    defaultValues: {
      schoolId: "SCH-001",
      academicYearLabel: "2024/2025",
      semester: "ganjil",
      className: "7A",
      gradeLevel: 7,
      homeroomTeacherEmail: "guru.wali@sekolah.sch.id",
    },
  })

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Buat Kelas</CardTitle>
        <CardDescription>Registrasi rombel untuk tahun ajaran berjalan.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmitted)}>
            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="schoolId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ID Sekolah</FormLabel>
                    <FormControl>
                      <Input placeholder="UUID sekolah" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="academicYearLabel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tahun Ajaran</FormLabel>
                    <FormControl>
                      <Input placeholder="2024/2025" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="semester"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Semester</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="ganjil">Ganjil</SelectItem>
                        <SelectItem value="genap">Genap</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="gradeLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Jenjang / Tingkat</FormLabel>
                    <FormControl>
                      <Input type="number" min="1" max="12" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="className"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nama Kelas</FormLabel>
                  <FormControl>
                    <Input placeholder="Contoh: 7A" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="homeroomTeacherEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Wali Kelas</FormLabel>
                  <FormControl>
                    <Input placeholder="guru.wali@sekolah.sch.id" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => form.reset()}>
                Reset
              </Button>
              <Button type="submit">Simpan Kelas</Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}

function AssignmentForm({ onSubmitted }: { onSubmitted: (payload: AssignmentFormValues) => void }) {
  const form = useForm<AssignmentFormValues>({
    resolver: zodResolver(assignmentSchema),
    defaultValues: {
      schoolId: "SCH-001",
      className: "7A",
      subjectCode: "MTK-01",
      teacherEmail: "guru.mtk@sekolah.sch.id",
      effectiveStart: "2024-07-15",
      effectiveEnd: "2025-06-20",
      weeklyHours: 5,
    },
  })

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Penugasan Guru</CardTitle>
        <CardDescription>Atur guru pengampu dan durasi tugas mengajar.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmitted)}>
            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="schoolId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ID Sekolah</FormLabel>
                    <FormControl>
                      <Input placeholder="UUID sekolah" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="className"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nama Kelas</FormLabel>
                    <FormControl>
                      <Input placeholder="Contoh: 7A" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="subjectCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kode Mapel</FormLabel>
                    <FormControl>
                      <Input placeholder="MTK-01" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="teacherEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Guru</FormLabel>
                    <FormControl>
                      <Input placeholder="guru.mtk@sekolah.sch.id" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <FormField
                control={form.control}
                name="effectiveStart"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tanggal Mulai</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="effectiveEnd"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tanggal Selesai</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="weeklyHours"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Jam Pelajaran / Minggu</FormLabel>
                    <FormControl>
                      <Input type="number" min="1" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => form.reset()}>
                Reset
              </Button>
              <Button type="submit">Simpan Penugasan</Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}

export default function AdminInputPage() {
  const [studentSubmission, setStudentSubmission] = useState<SubmissionState<StudentFormValues>>(null)
  const [classSubmission, setClassSubmission] = useState<SubmissionState<ClassFormValues>>(null)
  const [assignmentSubmission, setAssignmentSubmission] = useState<SubmissionState<AssignmentFormValues>>(null)

  return (
    <div className="space-y-6 px-4 pb-16 lg:px-8">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-600">Admin Sekolah</Badge>
          <Badge variant="secondary">Input Data</Badge>
        </div>
        <h1 className="text-2xl font-semibold">Workspace Admin: Registrasi Data Sekolah</h1>
        <p className="text-sm text-muted-foreground max-w-3xl">
          Kelola data dasar sekolah secara terstruktur. Gunakan tab berikut untuk menambah siswa, membuat rombongan belajar, dan mengatur penugasan guru.
        </p>
      </div>

      <Tabs defaultValue="students" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="students">Siswa</TabsTrigger>
          <TabsTrigger value="classes">Kelas</TabsTrigger>
          <TabsTrigger value="assignments">Penugasan Guru</TabsTrigger>
        </TabsList>

        <TabsContent value="students" className="space-y-4">
          <StudentForm
            onSubmitted={(payload) =>
              setStudentSubmission({ success: true, payload })
            }
          />
          {studentSubmission && (
            <Alert>
              <AlertTitle>Siswa siap disimpan</AlertTitle>
              <AlertDescription>
                {studentSubmission.payload.fullName} ({studentSubmission.payload.nisn}) akan ditambahkan ke sekolah
                {` ${studentSubmission.payload.schoolId}`}.
              </AlertDescription>
            </Alert>
          )}
        </TabsContent>

        <TabsContent value="classes" className="space-y-4">
          <ClassForm
            onSubmitted={(payload) =>
              setClassSubmission({ success: true, payload })
            }
          />
          {classSubmission && (
            <Alert>
              <AlertTitle>Kelas siap dibuat</AlertTitle>
              <AlertDescription>
                Rombel {classSubmission.payload.className} tingkat {classSubmission.payload.gradeLevel} semester
                {` ${classSubmission.payload.semester}`} akan terhubung ke tahun ajaran
                {` ${classSubmission.payload.academicYearLabel}`}.
              </AlertDescription>
            </Alert>
          )}
        </TabsContent>

        <TabsContent value="assignments" className="space-y-4">
          <AssignmentForm
            onSubmitted={(payload) =>
              setAssignmentSubmission({ success: true, payload })
            }
          />
          {assignmentSubmission && (
            <Alert>
              <AlertTitle>Penugasan siap dipublikasi</AlertTitle>
              <AlertDescription>
                Guru {assignmentSubmission.payload.teacherEmail} akan mengampu {assignmentSubmission.payload.subjectCode} di kelas
                {` ${assignmentSubmission.payload.className}`} mulai {assignmentSubmission.payload.effectiveStart}.
              </AlertDescription>
            </Alert>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
