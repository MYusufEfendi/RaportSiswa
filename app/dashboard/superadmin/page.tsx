"use client"

import { useEffect, useMemo, useState } from "react"
import {
  IconBellRinging,
  IconBuildingCommunity,
  IconGauge,
  IconGift,
  IconShieldStar,
  IconTrendingUp,
} from "@tabler/icons-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useFieldArray, useForm } from "react-hook-form"
import { z } from "zod"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"

const stats = [
  {
    label: "Sekolah Aktif",
    value: "128",
    helper: "+6 dibanding bulan lalu",
    icon: IconBuildingCommunity,
  },
  {
    label: "Langganan Pro",
    value: "72",
    helper: "56% dari total tenant",
    icon: IconShieldStar,
  },
  {
    label: "Kuota Terpakai",
    value: "68%",
    helper: "12,4 TB dari 18 TB",
    icon: IconGauge,
  },
  {
    label: "Ticket Support",
    value: "14",
    helper: "5 menunggu respon",
    icon: IconBellRinging,
  },
]

type QuotaUsage = {
  id: string
  label: string
  used: number
  limit: number
  unit?: string
}

type School = {
  id: string
  name: string
  city: string
  plan: "Free" | "Pro"
  renewal: string
  usagePercent: number
  usageLabel: string
}

type Promotion = {
  id: string
  title: string
  detail: string
  status: string
}

const initialQuotaUsage: QuotaUsage[] = [
  {
    id: "students",
    label: "Siswa terdaftar",
    used: 18450,
    limit: 25000,
  },
  {
    id: "classes",
    label: "Kelas aktif",
    used: 820,
    limit: 1200,
  },
  {
    id: "assessments",
    label: "Penilaian / bulan",
    used: 49200,
    limit: 60000,
  },
  {
    id: "storage",
    label: "Penyimpanan file",
    used: 12.4,
    limit: 18,
    unit: "TB",
  },
]

const initialPrioritySchools: School[] = [
  {
    id: "smkn-1-bandung",
    name: "SMKN 1 Bandung",
    city: "Bandung",
    plan: "Pro",
    renewal: "23 Mei 2025",
    usagePercent: 82,
    usageLabel: "Kuota siswa",
  },
  {
    id: "smp-harapan-cerdas",
    name: "SMP Harapan Cerdas",
    city: "Jakarta",
    plan: "Free",
    renewal: "7 hari tersisa",
    usagePercent: 96,
    usageLabel: "Kuota penilaian",
  },
  {
    id: "sd-teladan-nusantara",
    name: "SD Teladan Nusantara",
    city: "Semarang",
    plan: "Pro",
    renewal: "Baru diperpanjang",
    usagePercent: 44,
    usageLabel: "Penyimpanan",
  },
]

const initialPromotions: Promotion[] = [
  {
    id: "promo-ramadan",
    title: "Promo Ramadan",
    detail: "Diskon 30% untuk upgrade Pro",
    status: "Berjalan sampai 30 April",
  },
  {
    id: "referal",
    title: "Referal Sekolah",
    detail: "Sekolah pengundang dapat bonus kuota",
    status: "12 sekolah ikut serta",
  },
]

const quotaSchema = z.object({
  quotas: z
    .array(
      z.object({
        id: z.string(),
        label: z.string().min(1, "Nama kuota wajib diisi"),
        used: z
          .coerce
          .number({ invalid_type_error: "Masukkan angka" })
          .min(0, "Pemakaian minimal 0"),
        limit: z
          .coerce
          .number({ invalid_type_error: "Masukkan angka" })
          .positive("Batas kuota harus lebih dari 0"),
        unit: z.string().optional(),
      })
    )
    .superRefine((quotas, ctx) => {
      quotas.forEach((quota, index) => {
        if (quota.used > quota.limit) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Pemakaian tidak boleh melebihi kuota",
            path: [index, "used"],
          })
        }
      })
    }),
})

type QuotaFormValues = z.infer<typeof quotaSchema>

const schoolSchema = z.object({
  name: z.string().min(3, "Nama sekolah minimal 3 karakter"),
  city: z.string().min(2, "Nama kota wajib diisi"),
  plan: z.enum(["Free", "Pro"]),
  renewal: z.string().min(2, "Informasi perpanjangan wajib diisi"),
  usageLabel: z.string().min(3, "Label kuota wajib diisi"),
  usagePercent: z
    .coerce
    .number({ invalid_type_error: "Masukkan angka" })
    .min(0, "Minimal 0%")
    .max(100, "Maksimal 100%"),
})

type SchoolFormValues = z.infer<typeof schoolSchema>

const promotionSchema = z.object({
  title: z.string().min(3, "Judul promo wajib diisi"),
  detail: z.string().min(5, "Detail promo minimal 5 karakter"),
  status: z.string().min(3, "Status promo wajib diisi"),
})

type PromotionFormValues = z.infer<typeof promotionSchema>

const blankSchoolValues: SchoolFormValues = {
  name: "",
  city: "",
  plan: "Pro",
  renewal: "",
  usageLabel: "Kuota siswa",
  usagePercent: 0,
}

const blankPromotionValues: PromotionFormValues = {
  title: "",
  detail: "",
  status: "",
}

const generateId = () =>
  typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2)

export default function SuperAdminDashboard() {
  const [quotaUsageData, setQuotaUsageData] = useState(initialQuotaUsage)
  const [prioritySchools, setPrioritySchools] = useState(initialPrioritySchools)
  const [promotions, setPromotions] = useState(initialPromotions)

  const [isQuotaDialogOpen, setIsQuotaDialogOpen] = useState(false)
  const [isSchoolDialogOpen, setIsSchoolDialogOpen] = useState(false)
  const [activeSchoolId, setActiveSchoolId] = useState<string | null>(null)
  const [isPromotionDialogOpen, setIsPromotionDialogOpen] = useState(false)
  const [activePromotionId, setActivePromotionId] = useState<string | null>(null)

  const quotaForm = useForm<QuotaFormValues>({
    resolver: zodResolver(quotaSchema),
    defaultValues: { quotas: quotaUsageData },
  })
  const { fields: quotaFields } = useFieldArray({
    control: quotaForm.control,
    name: "quotas",
  })

  useEffect(() => {
    if (isQuotaDialogOpen) {
      quotaForm.reset({ quotas: quotaUsageData })
    }
  }, [isQuotaDialogOpen, quotaUsageData, quotaForm])

  const schoolForm = useForm<SchoolFormValues>({
    resolver: zodResolver(schoolSchema),
    defaultValues: blankSchoolValues,
  })

  useEffect(() => {
    if (isSchoolDialogOpen) {
      const selectedSchool = activeSchoolId
        ? prioritySchools.find((school) => school.id === activeSchoolId)
        : null

      schoolForm.reset(
        selectedSchool
          ? {
              name: selectedSchool.name,
              city: selectedSchool.city,
              plan: selectedSchool.plan,
              renewal: selectedSchool.renewal,
              usageLabel: selectedSchool.usageLabel,
              usagePercent: selectedSchool.usagePercent,
            }
          : blankSchoolValues
      )
    } else {
      schoolForm.reset(blankSchoolValues)
      setActiveSchoolId(null)
    }
  }, [isSchoolDialogOpen, activeSchoolId, prioritySchools, schoolForm])

  const promotionForm = useForm<PromotionFormValues>({
    resolver: zodResolver(promotionSchema),
    defaultValues: blankPromotionValues,
  })

  useEffect(() => {
    if (isPromotionDialogOpen) {
      const selectedPromotion = activePromotionId
        ? promotions.find((promo) => promo.id === activePromotionId)
        : null

      promotionForm.reset(
        selectedPromotion
          ? {
              title: selectedPromotion.title,
              detail: selectedPromotion.detail,
              status: selectedPromotion.status,
            }
          : blankPromotionValues
      )
    } else {
      promotionForm.reset(blankPromotionValues)
      setActivePromotionId(null)
    }
  }, [isPromotionDialogOpen, activePromotionId, promotions, promotionForm])

  const quotaPercentages = useMemo(
    () =>
      quotaUsageData.map((quota) => ({
        ...quota,
        percent: quota.limit === 0 ? 0 : Math.round((quota.used / quota.limit) * 100),
      })),
    [quotaUsageData]
  )

  const handleQuotaSubmit = (values: QuotaFormValues) => {
    const sanitized = values.quotas.map((quota) => ({
      ...quota,
      label: quota.label.trim(),
      used: Number(quota.used),
      limit: Number(quota.limit),
      unit: quota.unit?.trim() ? quota.unit.trim() : undefined,
    }))

    setQuotaUsageData(sanitized)
    setIsQuotaDialogOpen(false)
  }

  const handleSchoolSubmit = (values: SchoolFormValues) => {
    const normalized = {
      name: values.name.trim(),
      city: values.city.trim(),
      plan: values.plan,
      renewal: values.renewal.trim(),
      usageLabel: values.usageLabel.trim(),
      usagePercent: Math.round(values.usagePercent),
    }

    if (activeSchoolId) {
      setPrioritySchools((current) =>
        current.map((school) =>
          school.id === activeSchoolId
            ? { ...school, ...normalized }
            : school
        )
      )
    } else {
      const newSchool: School = {
        id: generateId(),
        ...normalized,
      }

      setPrioritySchools((current) => [newSchool, ...current])
    }

    setIsSchoolDialogOpen(false)
  }

  const handlePromotionSubmit = (values: PromotionFormValues) => {
    const normalized = {
      title: values.title.trim(),
      detail: values.detail.trim(),
      status: values.status.trim(),
    }

    if (activePromotionId) {
      setPromotions((current) =>
        current.map((promo) =>
          promo.id === activePromotionId
            ? { ...promo, ...normalized }
            : promo
        )
      )
    } else {
      const newPromotion: Promotion = {
        id: generateId(),
        ...normalized,
      }

      setPromotions((current) => [newPromotion, ...current])
    }

    setIsPromotionDialogOpen(false)
  }

  return (
    <div className="@container/main flex flex-1 flex-col">
      <div className="flex flex-col gap-6 py-6">
        <header className="px-4 lg:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                Panel Superadmin RaportSiswa
              </h1>
              <p className="text-muted-foreground mt-1 max-w-2xl">
                Pantau performa tenant, kelola kuota dan promo, serta pastikan setiap sekolah
                tetap patuh kebijakan dan siap menerbitkan rapor tepat waktu.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => setIsQuotaDialogOpen(true)}>
                Kelola kuota
              </Button>
              <Button
                onClick={() => {
                  setActiveSchoolId(null)
                  setIsSchoolDialogOpen(true)
                }}
              >
                Tambah sekolah
              </Button>
            </div>
          </div>
        </header>

        <section className="grid gap-4 px-4 lg:px-6 @xl/main:grid-cols-2 @4xl/main:grid-cols-4">
          {stats.map((item) => (
            <Card
              key={item.label}
              className="@container/card data-[slot=card]:bg-gradient-to-br data-[slot=card]:from-primary/5"
            >
              <CardHeader className="gap-4">
                <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10">
                  <item.icon className="size-6 text-primary" />
                </div>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {item.label}
                </CardTitle>
                <div className="text-3xl font-semibold leading-tight">{item.value}</div>
                <CardDescription>{item.helper}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </section>

        <section className="grid gap-4 px-4 lg:px-6 @3xl/main:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="grid gap-4">
            <Card>
              <CardHeader className="items-start gap-2">
                <CardTitle className="text-xl font-semibold">Ringkasan kuota dan sinkronisasi</CardTitle>
                <CardDescription>
                  Tinjau batas penggunaan lintas sekolah dan dorong upgrade sebelum kuota habis.
                </CardDescription>
                <CardFooter className="px-0 pt-4">
                  <Badge variant="outline" className="gap-1">
                    <IconTrendingUp className="size-3" />
                    92% data tersinkron 24 jam terakhir
                  </Badge>
                </CardFooter>
              </CardHeader>
              <CardContent className="space-y-5">
                {quotaPercentages.map((quota) => (
                  <div key={quota.id} className="space-y-2">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <div className="font-medium">{quota.label}</div>
                      <span className="tabular-nums text-muted-foreground">
                        {quota.unit ? `${quota.used} ${quota.unit}` : quota.used.toLocaleString("id-ID")}
                        <span className="text-muted-foreground/70"> / </span>
                        {quota.unit
                          ? `${quota.limit} ${quota.unit}`
                          : quota.limit.toLocaleString("id-ID")}
                      </span>
                    </div>
                    <Progress value={quota.percent} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="items-start gap-2">
                <CardTitle>Sekolah prioritas minggu ini</CardTitle>
                <CardDescription>
                  Cek status langganan dan kuota tenant yang perlu perhatian segera.
                </CardDescription>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Sekolah</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Perpanjangan</TableHead>
                      <TableHead>Penggunaan</TableHead>
                      <TableHead className="w-[120px] text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {prioritySchools.map((school) => (
                      <TableRow key={school.id}>
                        <TableCell className="min-w-[180px]">
                          <div className="flex flex-col">
                            <span className="font-medium">{school.name}</span>
                            <span className="text-xs text-muted-foreground">{school.city}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={school.plan === "Pro" ? "default" : "outline"}>
                            {school.plan}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {school.renewal}
                        </TableCell>
                        <TableCell className="min-w-[180px]">
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                              <span>{school.usageLabel}</span>
                              <span className="tabular-nums">{school.usagePercent}%</span>
                            </div>
                            <Progress value={school.usagePercent} className="h-2" />
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setActiveSchoolId(school.id)
                              setIsSchoolDialogOpen(true)
                            }}
                          >
                            Kelola
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
              <CardFooter className="justify-end">
                <Button variant="outline" size="sm">
                  Lihat semua sekolah
                </Button>
              </CardFooter>
            </Card>
          </div>

          <div className="grid gap-4">
            <Card>
              <CardHeader className="items-start gap-2">
                <CardTitle>Promo & kampanye aktif</CardTitle>
                <CardDescription>
                  Pantau performa promo agar konversi upgrade sekolah tetap optimal.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {promotions.map((promo, index) => {
                  const isLast = index === promotions.length - 1

                  return (
                    <div key={promo.id} className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                            <IconGift className="size-5 text-primary" />
                          </div>
                          <div>
                            <div className="font-medium leading-tight">{promo.title}</div>
                            <div className="text-sm text-muted-foreground">{promo.detail}</div>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setActivePromotionId(promo.id)
                            setIsPromotionDialogOpen(true)
                          }}
                        >
                          Kelola
                        </Button>
                      </div>
                      <Badge variant="outline" className="ml-12 w-fit">
                        {promo.status}
                      </Badge>
                      {!isLast && <Separator className="ml-12" />}
                    </div>
                  )
                })}
              </CardContent>
              <CardFooter className="justify-end">
                <Button
                  size="sm"
                  onClick={() => {
                    setActivePromotionId(null)
                    setIsPromotionDialogOpen(true)
                  }}
                >
                  Buat promo baru
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader className="items-start gap-2">
                <CardTitle>Aktivitas audit terbaru</CardTitle>
                <CardDescription>
                  Setiap perubahan tercatat untuk memastikan kepatuhan dan keamanan data.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {auditLog.map((log) => (
                  <div key={log.action} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{log.actor}</span>
                      <span className="text-xs text-muted-foreground">{log.timestamp}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{log.action}</p>
                  </div>
                ))}
              </CardContent>
              <CardFooter className="justify-end">
                <Button variant="outline" size="sm">
                  Lihat riwayat lengkap
                </Button>
              </CardFooter>
            </Card>
          </div>
        </section>
      </div>

      <Dialog open={isQuotaDialogOpen} onOpenChange={setIsQuotaDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Kelola kuota penggunaan</DialogTitle>
            <DialogDescription>
              Atur ulang batas dan pemakaian kuota agar estimasi upgrade tenant tetap akurat.
            </DialogDescription>
          </DialogHeader>
          <Form {...quotaForm}>
            <form
              onSubmit={quotaForm.handleSubmit(handleQuotaSubmit)}
              className="space-y-6"
            >
              <div className="space-y-4">
                {quotaFields.map((field, index) => (
                  <div key={field.id} className="grid gap-4 rounded-lg border p-4">
                    <FormField
                      control={quotaForm.control}
                      name={`quotas.${index}.label`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nama kuota</FormLabel>
                          <FormControl>
                            <Input placeholder="Contoh: Siswa terdaftar" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid gap-4 md:grid-cols-2">
                      <FormField
                        control={quotaForm.control}
                        name={`quotas.${index}.used`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Pemakaian saat ini</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                min={0}
                                step="any"
                                inputMode="decimal"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={quotaForm.control}
                        name={`quotas.${index}.limit`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Batas kuota</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                min={0}
                                step="any"
                                inputMode="decimal"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={quotaForm.control}
                      name={`quotas.${index}.unit`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Satuan (opsional)</FormLabel>
                          <FormControl>
                            <Input placeholder="Contoh: TB, item" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                ))}
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsQuotaDialogOpen(false)}
                >
                  Batal
                </Button>
                <Button type="submit">Simpan perubahan</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={isSchoolDialogOpen}
        onOpenChange={(open) => {
          setIsSchoolDialogOpen(open)
          if (!open) {
            setActiveSchoolId(null)
          }
        }}
      >
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>
              {activeSchoolId ? "Perbarui sekolah prioritas" : "Tambah sekolah prioritas"}
            </DialogTitle>
            <DialogDescription>
              Sesuaikan detail tenant yang membutuhkan perhatian khusus dalam minggu ini.
            </DialogDescription>
          </DialogHeader>
          <Form {...schoolForm}>
            <form
              onSubmit={schoolForm.handleSubmit(handleSchoolSubmit)}
              className="space-y-6"
            >
              <div className="grid gap-4">
                <FormField
                  control={schoolForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nama sekolah</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: SMAN 1 Kota" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={schoolForm.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Kota / kabupaten</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: Jakarta" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={schoolForm.control}
                  name="plan"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Paket langganan</FormLabel>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih paket" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Pro">Pro</SelectItem>
                          <SelectItem value="Free">Free</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={schoolForm.control}
                  name="renewal"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status perpanjangan</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: 10 hari tersisa" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={schoolForm.control}
                  name="usageLabel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fokus pemakaian</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: Kuota penilaian" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={schoolForm.control}
                  name="usagePercent"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Persentase pemakaian</FormLabel>
                      <FormControl>
                        <Input type="number" min={0} max={100} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsSchoolDialogOpen(false)}
                >
                  Batal
                </Button>
                <Button type="submit">
                  {activeSchoolId ? "Simpan perubahan" : "Tambah ke daftar"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={isPromotionDialogOpen}
        onOpenChange={(open) => {
          setIsPromotionDialogOpen(open)
          if (!open) {
            setActivePromotionId(null)
          }
        }}
      >
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>
              {activePromotionId ? "Perbarui promo" : "Buat promo baru"}
            </DialogTitle>
            <DialogDescription>
              Tetapkan pesan dan status promo yang ditampilkan ke sekolah.
            </DialogDescription>
          </DialogHeader>
          <Form {...promotionForm}>
            <form
              onSubmit={promotionForm.handleSubmit(handlePromotionSubmit)}
              className="space-y-6"
            >
              <div className="grid gap-4">
                <FormField
                  control={promotionForm.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Judul promo</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: Promo Tahun Ajaran" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={promotionForm.control}
                  name="detail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Detail</FormLabel>
                      <FormControl>
                        <Textarea
                          rows={4}
                          placeholder="Ceritakan manfaat promo atau mekanisme program"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={promotionForm.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status / periode</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: Berjalan sampai 30 April" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsPromotionDialogOpen(false)}
                >
                  Batal
                </Button>
                <Button type="submit">
                  {activePromotionId ? "Simpan perubahan" : "Publikasikan promo"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

const auditLog = [
  {
    actor: "Superadmin",
    action: "Mengubah kuota penilaian SMKN 1 Bandung",
    timestamp: "10.42 • 12 Mar 2025",
  },
  {
    actor: "Admin SMP Harapan",
    action: "Mengundang 8 guru baru",
    timestamp: "09.15 • 12 Mar 2025",
  },
  {
    actor: "System",
    action: "Sinkronisasi offline selesai (48 item)",
    timestamp: "Semalam • 11 Mar 2025",
  },
]
