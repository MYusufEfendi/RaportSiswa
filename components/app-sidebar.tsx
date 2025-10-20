"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { useSession } from "@/lib/auth-client"
import {
  IconBuildingCommunity,
  IconChalkboard,
  IconDatabase,
  IconFileDescription,
  IconFileSpreadsheet,
  IconHelp,
  IconListDetails,
  IconReport,
  IconSchool,
  IconSettings,
  IconShieldStar,
  IconUpload,
} from "@tabler/icons-react"

import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const staticData = {
  navMain: [
    {
      title: "Dasbor Guru",
      url: "/dashboard/guru",
      icon: IconChalkboard,
      isActive: (pathname: string) => pathname.startsWith("/dashboard/guru"),
    },
    {
      title: "Input Nilai Guru",
      url: "/dashboard/guru/input",
      icon: IconListDetails,
    },
    {
      title: "Impor Nilai Guru",
      url: "/dashboard/guru/import",
      icon: IconFileSpreadsheet,
    },
    {
      title: "Dasbor Admin Sekolah",
      url: "/dashboard/sekolah",
      icon: IconBuildingCommunity,
      isActive: (pathname: string) => pathname.startsWith("/dashboard/sekolah"),
    },
    {
      title: "Input Data Sekolah",
      url: "/dashboard/sekolah/input",
      icon: IconDatabase,
    },
    {
      title: "Impor Data Sekolah",
      url: "/dashboard/sekolah/import",
      icon: IconUpload,
    },
    {
      title: "Portal Siswa",
      url: "/dashboard/siswa",
      icon: IconSchool,
      isActive: (pathname: string) => pathname.startsWith("/dashboard/siswa"),
    },
    {
      title: "Panel Superadmin",
      url: "/dashboard/superadmin",
      icon: IconShieldStar,
      isActive: (pathname: string) => pathname.startsWith("/dashboard/superadmin"),
    },
  ],
  navSecondary: [
    {
      title: "Pengaturan Sekolah",
      url: "#",
      icon: IconSettings,
    },
    {
      title: "Pusat Bantuan",
      url: "#",
      icon: IconHelp,
    },
    {
      title: "Log Import",
      url: "#",
      icon: IconReport,
    },
  ],
  documents: [
    {
      name: "Template Penilaian Guru",
      url: "/templates/guru-penilaian-template.xlsx",
      icon: IconFileSpreadsheet,
    },
    {
      name: "Template Import Nilai Guru",
      url: "/templates/guru-import-template.xlsx",
      icon: IconFileSpreadsheet,
    },
    {
      name: "Template Roster Sekolah",
      url: "/templates/sekolah-roster-template.xlsx",
      icon: IconFileDescription,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { data: session } = useSession()

  const userData = session?.user
    ? {
        name: session.user.name || "User",
        email: session.user.email,
        avatar: session.user.image || "/codeguide-logo.png",
      }
    : {
        name: "Guest",
        email: "guest@example.com",
        avatar: "/codeguide-logo.png",
      }

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <Link href="/">
                <Image
                  src="/codeguide-logo.png"
                  alt="RaportSiswa"
                  width={32}
                  height={32}
                  className="rounded-lg"
                />
                <span className="font-parkinsans text-base font-semibold">
                  RaportSiswa
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={staticData.navMain} />
        <NavDocuments items={staticData.documents} />
        <NavSecondary items={staticData.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={userData} />
      </SidebarFooter>
    </Sidebar>
  )
}
