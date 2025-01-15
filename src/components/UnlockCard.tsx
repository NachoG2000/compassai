import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PaymentButton } from "@/components/payment/PaymentButton"
import { Check, Lock, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface UnlockCardProps {
  resultId: string
}

export function UnlockCard({ resultId }: UnlockCardProps) {
  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-lg sm:text-xl">Desbloquear resultados completos</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <div className="flex items-center gap-2">
              <span className="line-through text-muted-foreground text-sm">$11.999</span>
              <span className="font-bold text-lg">$2.999</span>
              <span className="text-sm text-muted-foreground">(75% off)</span>
            </div>
            <Badge variant="outline" className="w-fit">
              <Sparkles className="h-3 w-3 mr-1" />
              Oferta por tiempo limitado
            </Badge>
          </div>
          
          <h3 className="font-semibold">Al desbloquear este test obtendrás:</h3>
          <ul className="space-y-2">
            {[
              "Análisis detallado de todas las categorías profesionales que coinciden con tu perfil",
              "Información completa de cada carrera recomendada",
              "Perspectivas laborales específicas para cada área",
              "Perfiles de graduado detallados por categoría",
              "Listado completo de carreras y universidades",
              "Detalles sobre modalidades, duración y requisitos",
            ].map((benefit, index) => (
              <li key={index} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                <span className="text-sm">{benefit}</span>
              </li>
            ))}
          </ul>
          <div className="space-y-2 bg-muted/50 p-4 rounded-lg">
            <p className="text-sm font-medium">¿Por qué nuestro precio es diferente?</p>
            <p className="text-sm text-muted-foreground">
              Nuestro test vocacional profesional tiene un costo hasta 10 veces menor que la competencia, 
              manteniendo la misma calidad y precisión gracias a nuestra tecnología de IA.
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            Nota: Este pago desbloquea los resultados completos para este test específico. 
            Cada nuevo test vocacional requerirá un desbloqueo independiente.
          </p>
        </div>
        
        <PaymentButton
          amount={2999}
          resultId={resultId}
          className="w-full"
        >
          <Lock className="mr-2 h-4 w-4" />
          Desbloquear Contenido Completo
        </PaymentButton>
      </CardContent>
    </Card>
  )
} 