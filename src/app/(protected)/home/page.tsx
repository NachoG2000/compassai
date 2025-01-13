import { Metadata } from "next"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PlusCircle, Lock, FileText, CreditCard, CalendarDays, ArrowRight } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/utils/supabase/server"
import { formatDate } from "@/lib/utils"
import { redirect } from 'next/navigation'
import { PaymentButton } from "@/components/payment/PaymentButton"

export const metadata: Metadata = {
  title: "Dashboard | Compass AI",
  description: "Dashboard de Compass AI",
}

interface Category {
  nombre_categoria: string;
  match_percentage: number | null;
  results_careers: Array<{
    career: {
      id: number;
      titulo: string;
      descripcion: string | null;
    } | null;
  }>;
}

interface BestMatch {
  category: Category | null;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  bestCareer: any | null;
}

async function getResults(userId: string) {
  const supabase = await createClient()
  
  const { data: results, error } = await supabase
    .from('results')
    .select(`
      id,
      user_id,
      filters,
      status,
      created_at,
      payments (
        status,
        payment_id
      ),
      results_categories (
        nombre_categoria,
        match_percentage,
        results_careers (
          career:career_id (
            id,
            titulo,
            descripcion
          )
        )
      )
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    console.error("Error fetching results:", error)
    return []
  }

  return results.map(result => {
    const bestCategory = result.results_categories.reduce<BestMatch>((best, currentCategory: Category) => {
      return !best.category || (currentCategory.match_percentage || 0) > (best.category.match_percentage || 0)
        ? { category: currentCategory, bestCareer: currentCategory.results_careers[0]?.career }
        : best;
    }, { category: null, bestCareer: null });

    const isPaid = result.payments?.some(payment => payment.status === 'approved')

    return {
      id: result.id,
      date: result.created_at,
      type: "Test Vocacional Completo",
      status: isPaid ? 'paid' : 'unpaid',
      result: isPaid && bestCategory.category
        ? `${bestCategory.bestCareer?.titulo} (${Math.round(bestCategory.category.match_percentage || 0)}% match)`
        : 'Resultados pendientes'
    };
  })
}

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/login')
  }

  const results = await getResults(user.id)

  return (
    <div className="p-6 space-y-6">
      {results.length === 0 ? (
        <Card className="w-full max-w-2xl mx-auto mt-12">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">¡Comienza tu viaje vocacional!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground text-center">
              Aún no has realizado ningún test vocacional. Descubre tu camino profesional 
              ideal tomando nuestro test completo.
            </p>
            <div className="flex justify-center">
              <Button asChild size="lg">
                <Link href="/cuestionario" className="flex items-center">
                  Realizar mi primer test
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>
            <Button asChild>
              <Link href="/cuestionario">
                <PlusCircle className="mr-2 h-4 w-4" />
                Nuevo Test
              </Link>
            </Button>
          </div>

          <div>
            <div className="mb-4">
              <h2 className="text-xl font-semibold">Mis Tests Vocacionales</h2>
              <p className="text-sm text-muted-foreground">
                Historial de tests realizados y sus resultados
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {results.map((result) => (
                <Card key={result.id} className="flex flex-col">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-base">{result.type}</CardTitle>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <CalendarDays className="mr-1 h-4 w-4" />
                          {result.date ? formatDate(result.date) : 'Fecha no disponible'}
                        </div>
                      </div>
                      <Badge variant={result.status === "paid" ? "success" : "outline"}>
                        {result.status === "paid" ? "Pagado" : "Completado"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 font-medium">
                      {result.status === "unpaid" && <Lock className="h-4 w-4 text-muted-foreground" />}
                      {result.result}
                    </div>
                  </CardContent>
                  <CardFooter className="mt-auto pt-6">
                    <div className="flex w-full flex-col gap-2">
                      {result.status === "paid" ? (
                        <Button asChild variant="outline" className="w-full">
                          <Link href={`/resultados/${result.id}`}>
                            <FileText className="mr-2 h-4 w-4" />
                            Ver Resultados Completos
                          </Link>
                        </Button>
                      ) : (
                        <>
                          <Button asChild variant="outline" className="w-full">
                            <Link href={`/resultados/${result.id}`}>
                              <FileText className="mr-2 h-4 w-4" />
                              Vista Previa
                            </Link>
                          </Button>
                          <PaymentButton
                            amount={2999}
                            resultId={result.id.toString()}
                          >
                            <CreditCard className="mr-2 h-4 w-4" />
                            Pagar
                          </PaymentButton>
                        </>
                      )}
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}