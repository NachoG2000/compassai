"use server"

import { createResult, createResultCareer, updateResultStatus } from "@/utils/supabase/results";
import { findMatchingCareers, generateProfile } from "@/utils/langchain/career-matching";
import { ResultAnswers, ResultFilters } from "@/utils/supabase/results";
import { generateCareerCategories } from "@/utils/langchain/career-categorization";
import { createResultCategory } from "@/utils/supabase/results";

type Question = {
  id: string;
  text: string;
}

type Phase = {
  id: string;
  title: string;
  questions?: Question[];
}

const ratingOptions = [
  { value: 1, label: "Muy en desacuerdo" },
  { value: 2, label: "En desacuerdo" },
  { value: 3, label: "Neutral" },
  { value: 4, label: "De acuerdo" },
  { value: 5, label: "Muy de acuerdo" },
];

function answersToText(answers: ResultAnswers, phases: Phase[]): string {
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

export async function processResults(
  userId: string,
  answers: ResultAnswers,
  filters: ResultFilters,
  phases: { id: string; title: string; questions?: { id: string; text: string; }[] }[]
) {
  try {
    console.log("[Process Results] Starting process for user:", userId);
    console.log("[Process Results] Filters:", filters);
    
    const formattedAnswers = answersToText(answers, phases);
    console.log("[Process Results] Formatted answers length:", formattedAnswers.length);
    console.log("[Process Results] Formatted answers:", formattedAnswers);
    
    // Generate user profile first
    const userProfile = await generateProfile(formattedAnswers);
    console.log('[Career Matching] Generated user profile:', userProfile);

    // 1. Create initial result
    console.log("[Process Results] Creating initial result...");
    const result = await createResult(userId, filters, userProfile);
    console.log("[Process Results] Result created with ID:", result.id);

    // 2. Find matching careers
    console.log("[Process Results] Finding matching careers...");
    const matchingCareers = await findMatchingCareers(userProfile, filters);
    console.log("[Process Results] Found careers count:", matchingCareers.length);
    
    // 3. Process matching careers and generate categories
    console.log("[Process Results] Starting career categorization");
    const careersFormatted = matchingCareers.map(career => ({
      id: career.metadata.id,
      titulo: career.metadata.titulo || career.pageContent
    }));

    const categorization = await generateCareerCategories(
      result.id,
      userProfile,
      careersFormatted
    );

    // 4. Create categories and career associations
    for (const category of categorization.results_categories) {
      console.log("[Process Results] Creating category:", category.nombre_categoria);
      const resultCategory = await createResultCategory(result.id, category);
      
      // Find careers for this category based on index
      const categoryCareers = categorization.results_careers.filter(
        rc => rc.category_index === categorization.results_categories.indexOf(category)
      );

      // Create career associations
      for (const careerAssoc of categoryCareers) {
        console.log("[Process Results] Creating career association:", careerAssoc.career_id);
        await createResultCareer(careerAssoc.career_id, resultCategory.id);
      }
    }
    
    await updateResultStatus(String(result.id), 'completed');
    console.log("[Process Results] Process completed successfully");
    
    return { success: true, resultId: result.id };
    
  } catch (error) {
    console.error("[Process Results] Error in process:", error);
    throw error;
  }
} 