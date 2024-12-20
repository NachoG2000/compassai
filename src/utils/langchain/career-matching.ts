import { ChatOpenAI } from "@langchain/openai";
import { OpenAIEmbeddings } from "@langchain/openai";
import { SupabaseVectorStore } from "@langchain/community/vectorstores/supabase";
import { createClient } from "@/utils/supabase/server";
import { ResultAnswers, ResultFilters } from "../supabase/results";

export async function findMatchingCareers(
  userProfile: string,
  filters: ResultFilters
) {
  console.log('[Career Matching] Starting career search with filters:', filters);
  const client = await createClient();

  try {

    const vectorStore = new SupabaseVectorStore(
      new OpenAIEmbeddings({  
        openAIApiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY
      }), 
      {
        client,
        tableName: "careers",
        queryName: "match_careers",
        filter: filters.tipo_institucion === "ambos" 
          ? {
              modalidad: filters.modalidad,
              duracion_valor: {
                gte: filters.duracionMin,
                lte: filters.duracionMax
              }
            }
          : {
              modalidad: filters.modalidad,
              tipo_institucion: filters.tipo_institucion,
              duracion_valor: {
                gte: filters.duracionMin,
                lte: filters.duracionMax
              }
            }
      }
    );

    // Use the generated profile instead of raw answers
    const similarCareers = await vectorStore.similaritySearch(userProfile, 50);
    console.log('[Career Matching] Found similar careers:', similarCareers.length);

    // Verificar el contenido de las carreras similares
    similarCareers.forEach((career, index) => {
      console.log(`[Career Matching] Career ${index + 1}:`, career);
    });

    return similarCareers;
  } catch (error) {
    console.error('[Career Matching] Error in vector search:', error);
    throw error;
  }
}

export async function generateProfile(answers: string): Promise<string> {
  try {
    const llm = new ChatOpenAI({
      openAIApiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
      modelName: "gpt-4o-mini",
      temperature: 0.7
    });

    const prompt = `Eres un experto en crear perfiles de usuario detallados basados en una serie de preguntas y respuestas. Este perfil se utilizará para encontrar similitudes con embeddings de carreras universitarias mediante búsqueda semántica. Tu objetivo es analizar la información proporcionada y generar una descripción narrativa y detallada que capture la esencia del perfil profesional del usuario.

    Se te proporcionará un conjunto de preguntas y respuestas en el siguiente formato:
    <preguntas_y_respuestas>
    ${answers}
    </preguntas_y_respuestas>

    Cada pregunta está precedida por un código (ej: p1, i1, h1) seguido de la respuesta del usuario. Las respuestas siguen una escala de acuerdo: "Muy de acuerdo", "De acuerdo", "Neutral", "En desacuerdo", "Muy en desacuerdo".

    PROCESO DE ANÁLISIS:

    VALIDACIÓN INICIAL
    - Verifica que haya suficientes respuestas definitorias (no neutrales) en cada categoría
    - Identifica si hay al menos una preferencia clara (Muy de acuerdo/Muy en desacuerdo) por categoría
    - Si faltan datos críticos en alguna área, indícalo al inicio del perfil

    CLASIFICACIÓN DE RESPUESTAS
    Agrupa las respuestas según:
    - p: Rasgos de personalidad
    - i: Intereses y preferencias
    - h: Habilidades y capacidades

    Para cada respuesta, considera su peso según la escala:
    - "Muy de acuerdo/desacuerdo": Características definitorias del perfil
    - "De acuerdo/desacuerdo": Tendencias significativas
    - "Neutral": Áreas de potencial desarrollo

    ANÁLISIS DE CONTRADICCIONES
    Cuando encuentres respuestas contradictorias:
    - Identifica el contexto específico de cada contradicción
    - Analiza si podría indicar preferencias situacionales
    - Describe cómo estas aparentes contradicciones podrían ser ventajosas
    - Incorpora este análisis en la narrativa del perfil

    IDENTIFICACIÓN DE PATRONES CRUZADOS
    Busca combinaciones significativas entre categorías, como:
    - Capacidades analíticas + intereses tecnológicos + rasgos de autonomía
    - Habilidades sociales + intereses de servicio + capacidades comunicativas

    GENERACIÓN DEL PERFIL
    Crea un perfil narrativo que incluya:
    a) Resumen General (30-50 palabras)
       - Captura la esencia del perfil profesional y características distintivas
    b) Competencias Principales
       - 5-7 competencias más relevantes con nivel de dominio y evidencia
    c) Áreas de Conocimiento e Intereses
       - 4-6 campos o áreas de mayor afinidad o potencial
    d) Preferencias de Entorno Laboral
       - 3-5 tipos de entornos ideales para desarrollo
    e) Trayectorias Profesionales Sugeridas
       - 4-6 roles o campos profesionales alineados
    f) Áreas de Desarrollo
       - Oportunidades de crecimiento y caminos de desarrollo

    OPTIMIZACIÓN PARA EMBEDDINGS
    Incluye en la narrativa:
    - Términos técnicos específicos de la industria
    - Vocabulario consistente con descripciones de carreras universitarias
    - Balance entre términos técnicos y descripciones accesibles
    - Sinónimos relevantes para mejorar el matching semántico

    VALIDACIÓN FINAL
    Verifica que el perfil:
    - Refleje el peso de las respuestas extremas
    - Incorpore contradicciones significativas
    - Mantenga coherencia interna
    - Sea relevante para búsqueda de carreras
    - Mantenga un flujo narrativo natural

    CONSIDERACIONES IMPORTANTES:
    - Basa tu análisis solo en la información proporcionada
    - Evita suposiciones injustificadas
    - Usa lenguaje preciso y profesional
    - Destaca patrones únicos y combinaciones distintivas
    - Mantén el foco en características relevantes para carreras universitarias

    Presenta el perfil final dentro de las etiquetas <perfil_usuario></perfil_usuario>, estructurado en párrafos cohesivos y bien conectados, manteniendo un estilo narrativo fluido y profesional.`;

    const response = await llm.invoke(prompt);
    
    const contentString = typeof response.content === 'string' 
      ? response.content 
      : Array.isArray(response.content) 
        ? response.content.map(c => 'text' in c ? c.text : '').join('') 
        : '';

    // Extract the profile from between the tags
    const profileMatch = contentString.match(/<perfil_usuario>([\s\S]*)<\/perfil_usuario>/);
    if (!profileMatch) {
      throw new Error('No se pudo generar el perfil del usuario correctamente');
    }

    return profileMatch[1].trim();
  } catch (error) {
    console.error('[Generate Profile] Error generating user profile:', error);
    throw error;
  }
}