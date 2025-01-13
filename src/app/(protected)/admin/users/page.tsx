import { createClient } from "@/utils/supabase/server"
import { columns } from "./columns"
import { DataTable } from "./components/data-table"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Usuarios | Panel de Administración",
  description: "Gestión de usuarios de la aplicación",
}

export default async function UsersPage() {
  const supabase = await createClient()
  
  const { data: users, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error("Error fetching users:", error)
    return null
  }

  return (
    <div className="container max-w-7xl p-4 py-6 sm:p-6">
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold sm:text-3xl">Usuarios</h1>
          <p className="text-sm text-muted-foreground sm:text-base">
            Gestiona los usuarios de la aplicación
          </p>
        </div>

        <DataTable columns={columns} data={users} />
      </div>
    </div>
  )
} 