import { ChatOpenAI } from "@langchain/openai";
import { OpenAIEmbeddings } from "@langchain/openai";
import { SupabaseVectorStore } from "@langchain/community/vectorstores/supabase";
import { createClient } from "@/utils/supabase/server";
import { ResultFilters } from "../supabase/results";

export async function findMatchingCareers(
  userProfile: string,
  filters: ResultFilters
) {
  console.log('[Career Matching] Starting career search with filters:', filters);
  const client = await createClient();

  try {

    const vectorStore = new SupabaseVectorStore(
      new OpenAIEmbeddings({  
        openAIApiKey: process.env.OPENAI_API_KEY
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
      openAIApiKey: process.env.OPENAI_API_KEY,
      modelName: "gpt-4o-mini",
      temperature: 0.7
    });

    const prompt = `Eres un experto en crear perfiles de usuario detallados basados en una serie de preguntas y respuestas. Este perfil se utilizará para encontrar similitudes con embeddings de carreras universitarias mediante búsqueda semántica. Tu objetivo es analizar la información proporcionada y generar una descripción narrativa y detallada que se dirija directamente al usuario, capturando la esencia de su perfil profesional.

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

    FORMATO DE SALIDA:
    El perfil debe estar estructurado OBLIGATORIAMENTE usando las siguientes etiquetas XML en el orden especificado, y debe dirigirse directamente al usuario usando "tú" y "tu":

    1. <perfil_usuario>
       - Etiqueta principal que engloba todo el contenido
       
    2. <resumen_general>
       - Párrafo de 30-50 palabras capturando la esencia del perfil
       - Debe ser cohesivo y fluido
       - Debe dirigirse directamente al usuario (ej: "Tu perfil muestra que eres una persona...")
       
    3. <competencias_principales>
       - Lista de 5-7 competencias numeradas
       - Cada competencia debe incluir nivel de dominio y evidencia
       - Usar lenguaje directo (ej: "Demuestras habilidad para...")
       
    4. <areas_de_conocimiento_e_intereses>
       - Lista de 4-6 campos o áreas numeradas
       - Cada área debe incluir una breve descripción
       
    5. <preferencias_de_entorno_laboral>
       - Lista de 3-5 tipos de entornos numerados
       - Cada preferencia debe incluir justificación
       
    6. <trayectorias_profesionales_sugeridas>
       - Lista de 4-6 roles o campos numerados
       - Cada trayectoria debe incluir justificación
       
    7. <areas_de_desarrollo>
       - Lista de oportunidades de crecimiento numeradas
       - Cada área debe incluir sugerencias específicas

    Reglas de formato OBLIGATORIAS:
    - TODAS las secciones deben estar presentes y en el orden especificado
    - CADA sección debe estar envuelta en sus etiquetas correspondientes
    - Las listas deben estar numeradas usando el formato: "1. **Título** - Descripción"
    - El contenido debe mantener un estilo narrativo profesional y cohesivo
    - NO uses viñetas ni guiones, solo numeración
    - NO agregues etiquetas adicionales no especificadas
    - NO omitas ninguna de las etiquetas requeridas

    Ejemplo de estructura:
    <perfil_usuario>
      <resumen_general>
        Tu perfil muestra que eres una persona metódica y organizada, con una clara inclinación hacia...
      </resumen_general>
      <competencias_principales>
        1. **Competencia** - Demuestras un alto nivel en...
        [Resto de competencias...]
      </competencias_principales>
      [Resto de secciones...]
    </perfil_usuario>

    OPTIMIZACIÓN PARA EMBEDDINGS
    Incluye en la narrativa:
    - Términos técnicos específicos de la industria
    - Vocabulario consistente con descripciones de carreras universitarias
    - Balance entre términos técnicos y descripciones accesibles
    - Sinónimos relevantes para mejorar el matching semántico

    VALIDACIÓN FINAL:
    Antes de devolver el resultado, verifica que:
    - Todas las etiquetas estén presentes y correctamente cerradas
    - El orden de las secciones sea el especificado
    - El formato de numeración sea consistente
    - La estructura XML sea válida
    - El contenido cumpla con los requisitos de extensión`;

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