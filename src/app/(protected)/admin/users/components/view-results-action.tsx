"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Eye, Search } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { createClient } from "@/utils/supabase/client"
import { useRouter } from "next/navigation"

interface ViewResultsActionProps {
  userId: string
}

export function ViewResultsAction({ userId }: ViewResultsActionProps) {
  const [results, setResults] = useState<{ id: string }[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  
  const fetchResults = async () => {
    setIsLoading(true)
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('results')
      .select('id')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    
    setIsLoading(false)
    if (error) {
      console.error("Error fetching results:", error)
      return
    }
    
    setResults(data || [])
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button 
          variant="ghost" 
          className="h-8 w-8 p-0"
          onClick={fetchResults}
        >
          <Search className="h-4 w-4" />
          <span className="sr-only">Ver resultados</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Resultados del Usuario</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Cargando resultados...</p>
          ) : results.length > 0 ? (
            <div className="space-y-2">
              {results.map((result) => (
                <div 
                  key={result.id} 
                  className="flex items-center justify-between rounded-lg border p-2"
                >
                  <span className="text-sm font-medium">{result.id}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => router.push(`/resultados/${result.id}`)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No hay resultados disponibles</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
} 