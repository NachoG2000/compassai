import { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { UsersIcon } from "lucide-react"

export const metadata: Metadata = {
  title: "Panel de Administración | Compass AI",
  description: "Panel de administración de Compass AI",
}

export default function AdminPage() {
  return (
    <div className="container max-w-7xl p-4 py-6 sm:p-6">
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold sm:text-3xl">Panel de Administración</h1>
          <p className="text-sm text-muted-foreground sm:text-base">
            Bienvenido al panel de administración de Compass AI
          </p>
        </div>

        <div className="grid gap-6">
          <div className="rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Usuarios</h2>
              <Link href="/admin/users">
                <Button>
                  <UsersIcon className="mr-2 h-4 w-4" />
                  Ver Usuarios
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 