"use client"
import React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Label } from "@/components/ui/label"
import { User, Lightbulb, Brain, CheckCircle, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState, useRef } from "react"
import { useRouter } from "next/navigation";
import { processResults } from "@/app/actions/process-results";
import { toast } from "@/hooks/use-toast"; // Asumiendo que usas sonner para notificaciones
import { createClient } from "@/utils/supabase/client"

// Mock data for the questionnaire phases
const phases = [
  {
    id: "personalidad",
    title: "Personalidad",
    iconName: "User",
    description: "Evaluación de rasgos de personalidad (Big Five + DISC)",
    questions: [
      {
        id: "p1",
        text: "Disfruto participar en eventos sociales y conocer nuevas personas.",
        category: "Extraversión / Sociabilidad"
      },
      {
        id: "p2",
        text: "Me considero una persona comprensiva y procuro llevarme bien con todos.",
        category: "Amabilidad / Cooperación"
      },
      {
        id: "p3",
        text: "Soy muy organizado/a y me gusta cumplir plazos y objetivos con puntualidad.",
        category: "Responsabilidad / Orden"
      },
      {
        id: "p4",
        text: "Manejo bien la presión y rara vez me siento desbordado/a por el estrés.",
        category: "Estabilidad Emocional"
      },
      {
        id: "p5",
        text: "Me entusiasma probar cosas nuevas y explorar distintos campos de conocimiento.",
        category: "Apertura a la Experiencia"
      },
      {
        id: "p6",
        text: "En equipos de trabajo, prefiero tomar la iniciativa y liderar las decisiones.",
        category: "Dominancia (DISC)"
      },
      {
        id: "p7",
        text: "Tengo facilidad para persuadir a otros y motivar al grupo.",
        category: "Influencia (DISC)"
      },
      {
        id: "p8",
        text: "Valoro mucho la armonía en el entorno y suelo evitar confrontaciones innecesarias.",
        category: "Estabilidad (DISC)"
      },
      {
        id: "p9",
        text: "Me siento seguro/a cuando sigo procedimientos establecidos de forma minuciosa.",
        category: "Cumplimiento / Rigidez (DISC)"
      },
      {
        id: "p10",
        text: "Prefiero colaborar antes que competir, incluso cuando complica mis resultados personales.",
        category: "Amabilidad vs. Asertividad"
      },
      {
        id: "p11",
        text: "Planifico mi día con detalle y me incomoda mucho cualquier cambio imprevisto.",
        category: "Orden vs. Flexibilidad"
      },
      {
        id: "p12",
        text: "Pocas veces experimento altibajos emocionales; suelo mantener la calma.",
        category: "Seguridad Emocional"
      },
      {
        id: "p13",
        text: "Confío fácilmente en las personas, incluso si no las conozco bien.",
        category: "Confianza en Extraños"
      },
      {
        id: "p14",
        text: "Suelo ser quien propone actividades o rompe el hielo en un grupo.",
        category: "Iniciativa vs. Reserva"
      },
      {
        id: "p15",
        text: "Si algo me interesa, investigo e indago hasta comprenderlo en profundidad.",
        category: "Curiosidad Intelectual"
      }
    ]
  },
  {
    id: "intereses",
    title: "Intereses Vocacionales",
    iconName: "Lightbulb",
    description: "Evaluación RIASEC + Strong Interest Inventory",
    questions: [
      {
        id: "i1",
        text: "Me gusta trabajar al aire libre, con maquinaria o herramientas.",
        category: "Realista (RIASEC)"
      },
      {
        id: "i2",
        text: "Disfruto investigar, resolver problemas lógicos y leer artículos científicos.",
        category: "Investigativo (RIASEC)"
      },
      {
        id: "i3",
        text: "Valoro la expresión creativa, como pintar, escribir o diseñar.",
        category: "Artístico (RIASEC)"
      },
      {
        id: "i4",
        text: "Me motiva ayudar a otras personas y colaborar con la comunidad.",
        category: "Social (RIASEC)"
      },
      {
        id: "i5",
        text: "Siento entusiasmo por crear proyectos propios y asumir riesgos en negocios.",
        category: "Emprendedor (RIASEC)"
      },
      {
        id: "i6",
        text: "Prefiero entornos laborales estructurados con roles y reglas definidas.",
        category: "Convencional (RIASEC)"
      },
      {
        id: "i7",
        text: "Me apasiona comprender el funcionamiento del cuerpo humano y cuidar a pacientes.",
        category: "Ciencias de la Salud"
      },
      {
        id: "i8",
        text: "Me interesan las computadoras, la programación y la innovación tecnológica.",
        category: "Tecnología y Programación"
      },
      {
        id: "i9",
        text: "Disfruto manejar presupuestos, planificar gastos e interpretar números.",
        category: "Finanzas y Contabilidad"
      },
      {
        id: "i10",
        text: "Me agrada enseñar, impartir conocimientos o capacitar a otros.",
        category: "Educación y Formación"
      },
      {
        id: "i11",
        text: "Disfruto actividades artísticas, como dibujo, diseño gráfico o escultura.",
        category: "Arte y Diseño"
      },
      {
        id: "i12",
        text: "Me atrae la publicidad, la comunicación corporativa y la estrategia de marketing.",
        category: "Comunicación y Marketing"
      },
      {
        id: "i13",
        text: "Me preocupa la sostenibilidad y quisiera trabajar en conservación del entorno.",
        category: "Medio Ambiente / Ecología"
      },
      {
        id: "i14",
        text: "Me encantaría un empleo que tuviera un impacto directo en la calidad de vida de las personas.",
        category: "Motivaciones Sociales"
      },
      {
        id: "i15",
        text: "Sería feliz profundizando en un ámbito de estudio específico y publicando trabajos científicos.",
        category: "Investigación Académica"
      }
    ]
  },
  {
    id: "habilidades",
    title: "Habilidades",
    iconName: "Brain",
    description: "Evaluación de aptitudes (basado en DAT-5)",
    questions: [
      {
        id: "h1",
        text: "Comprendo y resumo textos complejos con relativa facilidad.",
        category: "Razonamiento Verbal"
      },
      {
        id: "h2",
        text: "Suelo resolver problemas matemáticos en poco tiempo y con precisión.",
        category: "Razonamiento Numérico"
      },
      {
        id: "h3",
        text: "Identifico patrones y analogías rápidamente aun sin información concreta.",
        category: "Razonamiento Abstracto"
      },
      {
        id: "h4",
        text: "Se me facilita interpretar diagramas, planos o construir objetos con piezas (ej. rompecabezas 3D).",
        category: "Aptitud Espacial"
      },
      {
        id: "h5",
        text: "Tengo facilidad para reparar, ensamblar objetos o entender cómo funcionan dispositivos mecánicos.",
        category: "Habilidad Mecánica"
      },
      {
        id: "h6",
        text: "Detecto errores sutiles en tablas de datos o textos con relativa rapidez.",
        category: "Velocidad y Precisión Perceptiva"
      },
      {
        id: "h7",
        text: "Soy bueno/a redactando, corrigiendo ortografía y gramática de documentos.",
        category: "Aptitud Lingüística"
      },
      {
        id: "h8",
        text: "Tengo facilidad para generar ideas originales y soluciones poco convencionales.",
        category: "Aptitud Creativa"
      },
      {
        id: "h9",
        text: "Puedo desmenuzar un problema complejo en partes y buscar soluciones lógicas.",
        category: "Habilidad de Análisis Crítico"
      },
      {
        id: "h10",
        text: "Me desenvuelvo cómodamente al exponer o presentar ante un grupo.",
        category: "Facilidad para Hablar en Público"
      }
    ]
  },
  {
    id: "resumen",
    title: "Resumen",
    iconName: "CheckCircle",
    description: "Revisión final de tus respuestas"
  }
]

const phasesAux = [
    {
        id: "personalidad",
        title: "Personalidad",
        iconName: "User",
        description: "Evaluación de rasgos de personalidad (Big Five + DISC)",
        questions: [
            {
                id: "p1",
                text: "Disfruto participar en eventos sociales y conocer nuevas personas.",
                category: "Extraversión / Sociabilidad"
            },
            {
                id: "p2",
                text: "Me considero una persona comprensiva y procuro llevarme bien con todos.",
                category: "Amabilidad / Cooperación"
            }
        ]
    },
    {
        id: "intereses",
        title: "Intereses Vocacionales",
        iconName: "Lightbulb",
        description: "Evaluación RIASEC + Strong Interest Inventory",
        questions: [
            {
                id: "i1",
                text: "Me gusta trabajar al aire libre, con maquinaria o herramientas.",
                category: "Realista (RIASEC)"
            }
        ]
    },
    {
        id: "habilidades",
        title: "Habilidades",
        iconName: "Brain",
        description: "Evaluación de aptitudes (basado en DAT-5)",
        questions: [
            {
                id: "h1",
                text: "Comprendo y resumo textos complejos con relativa facilidad.",
                category: "Razonamiento Verbal"
            }
        ]
    },
    {
        id: "resumen",
        title: "Resumen",
        iconName: "CheckCircle",
        description: "Revisión final de tus respuestas"
    }
]

const ratingOptions = [
    { value: 1, label: "Muy en desacuerdo", emoji: "😣" },
    { value: 2, label: "En desacuerdo", emoji: "😕" },
    { value: 3, label: "Neutral", emoji: "😐" },
    { value: 4, label: "De acuerdo", emoji: "🙂" },
    { value: 5, label: "Muy de acuerdo", emoji: "😍" },
]

// Definimos el tipo para las respuestas
type Answers = {
  [questionId: string]: number;
}

// Añadir estas constantes
const provincias = [
  "Buenos Aires",
  "CABA",
  "Catamarca",
  "Chaco",
  "Chubut",
  "Córdoba",
  "Corrientes",
  "Entre Ríos",
  "Formosa",
  "Jujuy",
  "La Pampa",
  "La Rioja",
  "Mendoza",
  "Misiones",
  "Neuquén",
  "Río Negro",
  "Salta",
  "San Juan",
  "San Luis",
  "Santa Cruz",
  "Santa Fe",
  "Santiago del Estero",
  "Tierra del Fuego",
  "Tucumán"
]

type Filters = {
  modalidad: "distancia" | "presencial";
  provincia?: string;
  tipo_institucion: "publico" | "privado" | "ambos";
  duracionMin: number;
  duracionMax: number;
}

function answersToText(answers: Answers, phases: typeof phasesAux): string {
  const allQuestions = phases
    .filter(phase => phase.questions)
    .flatMap(phase => phase.questions || []);
    
  const getRatingLabel = (value: number) => {
    const option = ratingOptions.find(opt => opt.value === value);
    return option ? option.label : 'Sin respuesta';
  };

  const formattedAnswers = Object.entries(answers)
    .map(([questionId, value]) => {
      const question = allQuestions.find(q => q.id === questionId);
      if (!question) return null;
      
      return `${questionId}) ${question.text}: ${getRatingLabel(value)}`;
    })
    .filter(Boolean)
    .join('\n');

  return formattedAnswers;
}

export default function CuestionarioPage() {
  const [currentPhase, setCurrentPhase] = useState("personalidad")
  const [answers, setAnswers] = useState<Answers>({})
  const topRef = useRef<HTMLDivElement>(null)
  const [filters, setFilters] = useState<Filters>({
    modalidad: "distancia",
    tipo_institucion: "ambos",
    duracionMin: 2,
    duracionMax: 6
  })

  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFinish = async () => {
    try {
      setIsProcessing(true);
      
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        console.error("[Cliente] No se encontró usuario autenticado");
        toast({
          variant: "destructive",
          title: "Error",
          description: "No se encontró un usuario autenticado"
        });
        return;
      }
      
      // Crear una versión simplificada de phases sin los iconos
      const simplifiedPhases = phases.map(({ iconName, ...rest }) => rest);
      
      const result = await processResults(
        user.id,
        answers,
        filters,
        simplifiedPhases
      );
      
      router.push(`/resultados/${result.resultId}`);
      
    } catch (error) {
      console.error("[Cliente] Error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Hubo un error al procesar tus resultados. Por favor intenta nuevamente."
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const phaseOrder = ["personalidad", "intereses", "habilidades", "resumen"]
  const currentIndex = phaseOrder.indexOf(currentPhase)
  
  const handleAnswer = (questionId: string, value: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }))
  }

  const handleNext = () => {
    if (currentIndex < phaseOrder.length - 1) {
      setCurrentPhase(phaseOrder[currentIndex + 1])
      topRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentPhase(phaseOrder[currentIndex - 1])
      topRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const iconComponents = {
    User,
    Lightbulb,
    Brain,
    CheckCircle
  };

  return (
    <div className="container max-w-3xl py-6 px-4 md:px-6" ref={topRef}>
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold">Test Vocacional</h1>
        <p className="text-muted-foreground">
          Descubre tu vocación respondiendo algunas preguntas sobre ti
        </p>
      </div>

      <Tabs value={currentPhase} className="space-y-6">
        <div className="flex items-center justify-between">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto" aria-hidden="true">
            {phases.map((phase) => (
              <TabsTrigger 
                key={phase.id} 
                value={phase.id}
                className="data-[state=active]:font-medium pointer-events-none"
                disabled
              >
                {React.createElement(iconComponents[phase.iconName as keyof typeof iconComponents], { className: "h-4 w-4 lg:mx-2" })}
              </TabsTrigger>
            ))}
          </TabsList>
          <Progress 
            value={((currentIndex + 1) / phaseOrder.length) * 100} 
            className="w-[100px] hidden md:block" 
          />
        </div>

        {phases.slice(0, -1).map((phase) => (
          <TabsContent key={phase.id} value={phase.id}>
            <Card>
              <CardHeader>
                <CardTitle>{phase.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{phase.description}</p>
              </CardHeader>
              <CardContent className="space-y-8">
                {phase.questions?.map((question) => (
                  <div key={question.id} className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-base">{question.text}</Label>
                      <p className="text-sm text-muted-foreground">{question.category}</p>
                    </div>
                    
                    <div className="grid grid-cols-5 gap-2">
                      {ratingOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => handleAnswer(question.id, option.value)}
                          className={cn(
                            "flex flex-col items-center justify-center p-2 md:p-3 rounded-lg border-2 border-transparent hover:border-primary/50 transition-all",
                            "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 whitespace-break-spaces",
                            answers[question.id] === option.value 
                              ? "border-primary bg-primary/5" 
                              : ""
                          )}
                        >
                          <span className="text-2xl mb-1">{option.emoji}</span>
                          <span className="text-xs font-medium">{option.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                
                <div className="flex justify-between pt-6">
                  <Button 
                    variant="outline" 
                    onClick={handlePrevious}
                    disabled={currentIndex === 0}
                  >
                    Anterior
                  </Button>
                  <Button 
                    onClick={handleNext}
                    disabled={!hasAnsweredAllQuestions(phase.questions || [], answers)}
                  >
                    {currentIndex === phaseOrder.length - 2 ? "Finalizar" : "Siguiente"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}

        <TabsContent value="resumen">
          <Card>
            <CardHeader>
              <CardTitle>Filtros de Búsqueda</CardTitle>
              <p className="text-sm text-muted-foreground">
                Ajusta estos criterios para encontrar carreras que se adapten a tus necesidades
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Modalidad */}
              <div className="space-y-3">
                <Label>Modalidad de Estudio</Label>
                <div className="flex gap-4">
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="distancia"
                      name="modalidad"
                      checked={filters.modalidad === "distancia"}
                      onChange={() => setFilters(prev => ({
                        ...prev,
                        modalidad: "distancia",
                        provincia: undefined
                      }))}
                      className="h-4 w-4"
                    />
                    <Label htmlFor="distancia" className="font-normal">A distancia</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="presencial"
                      name="modalidad"
                      disabled
                      className="h-4 w-4"
                    />
                    <Label htmlFor="presencial" className="font-normal text-muted-foreground">
                      Presencial (próximamente)
                    </Label>
                  </div>
                </div>
              </div>

              {/* Tipo de Institución */}
              <div className="space-y-3">
                <Label>Tipo de Institución</Label>
                <div className="flex gap-4">
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="publico"
                      name="tipo"
                      checked={filters.tipo_institucion === "publico"}
                      onChange={() => setFilters(prev => ({...prev, tipo_institucion: "publico"}))}
                      className="h-4 w-4"
                    />
                    <Label htmlFor="publico" className="font-normal">Pública</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="privado"
                      name="tipo"
                      checked={filters.tipo_institucion === "privado"}
                      onChange={() => setFilters(prev => ({...prev, tipo_institucion: "privado"}))}
                      className="h-4 w-4"
                    />
                    <Label htmlFor="privado" className="font-normal">Privada</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="ambos"
                      name="tipo"
                      checked={filters.tipo_institucion === "ambos"}
                      onChange={() => setFilters(prev => ({...prev, tipo_institucion: "ambos"}))}
                      className="h-4 w-4"
                    />
                    <Label htmlFor="ambos" className="font-normal">Ambas</Label>
                  </div>
                </div>
              </div>

              {/* Duración */}
              <div className="space-y-3">
                <Label>Duración de la Carrera</Label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="duracionMin" className="text-sm text-muted-foreground">
                      Mínimo (años)
                    </Label>
                    <select
                      id="duracionMin"
                      value={filters.duracionMin}
                      onChange={(e) => setFilters(prev => ({
                        ...prev,
                        duracionMin: Number(e.target.value),
                        duracionMax: Math.max(Number(e.target.value), prev.duracionMax)
                      }))}
                      className="w-full rounded-md border p-2"
                    >
                      {[1,2,3,4,5,6].map(year => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duracionMax" className="text-sm text-muted-foreground">
                      Máximo (años)
                    </Label>
                    <select
                      id="duracionMax"
                      value={filters.duracionMax}
                      onChange={(e) => setFilters(prev => ({
                        ...prev,
                        duracionMax: Math.max(Number(e.target.value), prev.duracionMin)
                      }))}
                      className="w-full rounded-md border p-2"
                    >
                      {[2,3,4,5,6].map(year => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-6">
                <Button 
                  variant="outline" 
                  onClick={handlePrevious}
                >
                  Anterior
                </Button>
                <Button 
                  onClick={handleFinish}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Procesando...
                    </>
                  ) : (
                    "Ver Resultados"
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Funciones auxiliares
function hasAnsweredAllQuestions(questions: Array<{id: string}>, answers: Answers): boolean {
  return questions.every(q => answers[q.id] !== undefined)
}

function calculatePersonalityScores(answers: Answers) {
  // Implementar lógica para calcular puntuaciones de personalidad
  return {
    extraversion: 0,
    agreeableness: 0,
    conscientiousness: 0,
    neuroticism: 0,
    openness: 0
  }
}

function calculateInterestScores(answers: Answers) {
  // Implementar lógica para calcular puntuaciones de intereses
  return {
    realistic: 0,
    investigative: 0,
    artistic: 0,
    social: 0,
    enterprising: 0,
    conventional: 0
  }
}

function calculateSkillScores(answers: Answers) {
  // Implementar lógica para calcular puntuaciones de habilidades
  return {
    verbal: 0,
    numerical: 0,
    abstract: 0,
    spatial: 0,
    mechanical: 0
  }
} 