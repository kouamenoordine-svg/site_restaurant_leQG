import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase-server"
import { AdminSidebar } from "@/components/admin/sidebar"
import { AdminNotifications } from "@/components/admin/notifications"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/admin/login")
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] flex">
      <AdminSidebar userEmail={user.email ?? ""} />
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        <div className="flex justify-end mb-4">
          <AdminNotifications />
        </div>
        {children}
      </main>
    </div>
  )
}
