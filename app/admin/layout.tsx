import type React from "react"
import { Sidebar } from "@/components/sidebar"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen">
      <Sidebar />
      <main className="pt-16 px-4 md:px-6 lg:px-8 pb-16">{children}</main>
    </div>
  )
}
