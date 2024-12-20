import { Metadata } from "next"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Brain } from 'lucide-react'
import { createClient } from "@/utils/supabase/server"
import { redirect } from "next/navigation"
import { CategoryCard } from "@/components/CategoryCard"

export const metadata: Metadata = {
  title: "Resultados por Categoría | VocaPath",
  description: "Resultados de tu test vocacional agrupados por categoría",
}

interface Props {
  params: Promise<{
    resultadoId: string
  }>
}

async function getResult(resultadoId: string) {
  const supabase = await createClient()
  
  const { data: result, error } = await supabase
    .from('results')
    .select(`
      id,
      user_id,
      user_profile,
      created_at,
      results_categories (
        id,
        nombre_categoria,
        match_percentage,
        reason,
        job_outlook,
        graduate_profile,
        results_careers (
          career:career_id (
            id,
            titulo,
            descripcion,
            modalidad,
            tipo_institucion,
            duracion_valor,
            duracion_unidad,
            metadata
          )
        )
      )
    `)
    .eq('id', resultadoId)
    .single()
    
  if (error || !result) {
    console.error("Error fetching result:", error)
    redirect('/home')
  }

  return {
    id: result.id,
    userProfile: result.user_profile,
    categories: result.results_categories.map(category => ({
      id: category.id,
      name: category.nombre_categoria,
      match_percentage: category.match_percentage,
      reason: category.reason,
      job_outlook: category.job_outlook,
      graduate_profile: category.graduate_profile,
      careers: category.results_careers
        .filter(rc => rc.career !== null)
        .map(rc => ({
          id: rc.career!.id,
          name: rc.career!.titulo,
          description: rc.career!.descripcion || '',
          modality: rc.career!.modalidad || '',
          type: rc.career!.tipo_institucion || '',
          duration: rc.career!.duracion_valor && rc.career!.duracion_unidad 
            ? `${rc.career!.duracion_valor} ${rc.career!.duracion_unidad}`
            : '',
          metadata: rc.career!.metadata
        })) 
    }))
  }
}

export default async function ResultPage({ params }: Props) {
  const { resultadoId } = await params;
  const result = await getResult(resultadoId);
  
  if (!result) {
    redirect('/home');
  }

  return (
    <div className="container max-w-4xl p-4 py-6 sm:p-6">
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold sm:text-3xl">Tus Resultados por Categoría</h1>
          <p className="text-sm text-muted-foreground sm:text-base">
            Basado en tu perfil, estas son las categorías y carreras más afines a tus intereses y habilidades.
          </p>
        </div>

        <Alert className="text-sm">
          <Brain className="h-4 w-4" />
          <AlertTitle className="text-md font-semibold">Análisis de tu Perfil</AlertTitle>
          <AlertDescription>
            {result.userProfile}
          </AlertDescription>
        </Alert>

        <div className="space-y-6">
          <h2 className="text-xl font-semibold sm:text-2xl">Categorías Recomendadas</h2>

          {result.categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </div>
  )
}
