import { ChatOpenAI } from "@langchain/openai";
import { Database } from "@/database.types";

type Career = {
  id: number;
  titulo: string;
};

type CategoryResult = {
  results_categories: Array<{
    nombre_categoria: string;
    match_percentage: number;
    reason: string;
    job_outlook: string;
    graduate_profile: string;
  }>;
  results_careers: Array<{
    career_id: number;
    category_index: number;
  }>;
};

type CareerResponse = {
  career_id: string;
  category_index: number;
};

export async function generateCareerCategories(
  resultId: string,
  userProfile: string,
  careers: Array<{ id: number; titulo: string; }>
): Promise<CategoryResult> {
  const llm = new ChatOpenAI({
    openAIApiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
    modelName: "gpt-4o-mini",
    temperature: 0.7
  });

  const prompt = `Eres un asistente especializado en orientación vocacional que debe analizar y categorizar carreras universitarias según el perfil de un usuario.

  Entrada:
  - Perfil del Usuario: ${userProfile}
  - Carreras Disponibles: ${JSON.stringify(careers, null, 2)}

  PROCESO REQUERIDO:
  1. ANÁLISIS INICIAL DE CARRERAS:
     - Primero, analiza todas las carreras proporcionadas (${careers.length})
     - Agrúpalas en categorías naturales basadas en áreas de conocimiento y campos profesionales
     - Puedes crear hasta 10 categorías iniciales
  
  2. MATCHING CON PERFIL:
     - Analiza el perfil del usuario proporcionado, prestando atención a:
       * Competencias principales
       * Áreas de conocimiento e intereses
       * Preferencias de entorno laboral
     - Evalúa qué categorías se alinean mejor con el perfil
  
  3. SELECCIÓN FINAL:
     - Selecciona las 5 categorías más relevantes para el usuario
     - Para cada categoría seleccionada, incluye las carreras que anteriormente se han seleccionado para esa categoría
  
  REQUISITOS DEL OUTPUT:
  {
      "results_categories": [
          {
              "nombre_categoria": "Nombre descriptivo de la categoría",
              "match_percentage": número entre 0-100,
              "reason": "Explicación PERSONALIZADA de por qué esta categoría es adecuada para el usuario, mencionando aspectos específicos de su perfil (agrega emojis si lo consideras necesario)",
              "job_outlook": "Perspectiva laboral MOTIVADORA y realista, enfocada en oportunidades (agrega emojis si lo consideras necesario)",
              "graduate_profile": "Competencias clave que el usuario ya tiene o podría desarrollar (agrega emojis si lo consideras necesario)"
          }
      ],
      "results_careers": [
          {
              "career_id": "ID de la carrera",
              "category_index": índice de la categoría (0-4)
          }
      ]
  }
  
  REGLAS IMPORTANTES:
  - Máximo 5 categorías en el output final
  - Tono positivo y motivador en todas las descripciones
  - Las explicaciones deben ser personalizadas según el perfil
  - Evita generalidades; sé específico en las descripciones
  - Distribuye las carreras de manera que cada categoría tenga un número similar
  - Solo incluye carreras que verdaderamente encajen con la categoría y el perfil
  
  RESPONDE ÚNICAMENTE CON EL JSON SOLICITADO.`

  const response = await llm.invoke(prompt);
  
  const contentString = typeof response.content === 'string' 
    ? response.content 
    : Array.isArray(response.content) 
      ? response.content.map(c => 'text' in c ? c.text : '').join('') 
      : '';

  console.log('[Generate Categories] Raw LLM response:', contentString);

  try {
    const jsonMatch = contentString.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON found in response');
    }
    
    const parsedJson = JSON.parse(jsonMatch[0]);
    
    console.log('[Generate Categories] Parsed categories:', JSON.stringify(parsedJson.results_categories, null, 2));
    console.log('[Generate Categories] Parsed career assignments:', parsedJson.results_careers.map((career: { career_id: string }) => {
      const careerInfo = careers.find(c => c.id === Number(career.career_id));
      return {
        ...career,
        titulo: careerInfo?.titulo || 'Título no encontrado'
      };
    }));
    
    if (!parsedJson.results_categories || !parsedJson.results_careers) {
      throw new Error('Invalid JSON structure');
    }
    
    const transformedResponse = {
      results_categories: parsedJson.results_categories,
      results_careers: parsedJson.results_careers.map((career: CareerResponse) => ({
        career_id: Number(career.career_id),
        category_index: career.category_index
      }))
    };
    
    return transformedResponse as CategoryResult;
  } catch (error) {
    console.error('[Generate Categories] Error parsing LLM response:', error);
    console.error('Raw response:', contentString);
    throw new Error('Failed to generate career categories');
  }
} 