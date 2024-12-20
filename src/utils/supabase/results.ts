import { createClient } from "@/utils/supabase/server";
import { Database } from "@/database.types";

export type ResultFilters = {
  modalidad: "distancia" | "presencial";
  provincia?: string;
  tipo_institucion: "publico" | "privado" | "ambos";
  duracionMin: number;
  duracionMax: number;
}

export type ResultAnswers = {
  [questionId: string]: number;
}

export async function createResult(userId: string, filters: ResultFilters, userProfile: string) {
  console.log('[Results DB] Creating result for user:', userId);
  const supabase = await createClient();
  
  const { data: result, error } = await supabase
    .from('results')
    .insert({
      user_id: userId,
      filters,
      status: 'processing',
      user_profile: userProfile
    })
    .select()
    .single();

  if (error) {
    console.error('[Results DB] Error creating result:', error);
    throw error;
  }

  console.log('[Results DB] Result created successfully:', result.id);
  return result;
}

export async function updateResultStatus(resultId: string, status: string) {
  console.log('[Results DB] Updating result status:', { resultId, status });
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('results')
    .update({ status })
    .eq('id', resultId);

  if (error) {
    console.error('[Results DB] Error updating result status:', error);
    throw error;
  }
  console.log('[Results DB] Status updated successfully');
}

// export async function createResultCareer(resultId: string, careerData: any) {
//   console.log('[Results DB] Creating result career for result:', resultId);
//   const supabase = await createClient();
  
//   const { error } = await supabase
//     .from('results_careers')
//     .insert(careerData);

//   if (error) {
//     console.error('[Results DB] Error creating result career:', error);
//     throw error;
//   }
//   console.log('[Results DB] Result career created successfully');
// }

type ResultCategory = {
  nombre_categoria: string;
  match_percentage: number;
  reason: string;
  job_outlook: string;
  graduate_profile: string;
};

export async function createResultCategory(
  resultId: number,
  category: ResultCategory
) {
  console.log('[Results DB] Creating result category for result:', resultId);
  const supabase = await createClient();
  
  const { data: resultCategory, error } = await supabase
    .from('results_categories')
    .insert({
      result_id: resultId,
      ...category,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    })
    .select()
    .single();

  if (error) {
    console.error('[Results DB] Error creating result category:', error);
    throw error;
  }

  return resultCategory;
}

export async function createResultCareer(
  careerId: number,
  resultsCategoryId: number
) {
  console.log('[Results DB] Creating result career association');
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('results_careers')
    .insert({
      career_id: careerId,
      results_category_id: resultsCategoryId
    });

  if (error) {
    console.error('[Results DB] Error creating result career association:', error);
    throw error;
  }
} 