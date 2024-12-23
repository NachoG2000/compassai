type ProfileSection = {
  title: string;
  content: string[];
};

export type ParsedProfile = {
  resumenGeneral: string;
  competenciasPrincipales: string[];
  areasConocimiento: string[];
  preferenciasEntorno: string[];
  trayectoriasProfesionales: string[];
  areasDesarrollo: string[];
};

export function parseUserProfile(xmlString: string): ParsedProfile {
  const getTagContent = (tag: string): string => {
    const match = xmlString.match(new RegExp(`<${tag}>(.*?)</${tag}>`, 's'));
    return match ? match[1].trim() : '';
  };

  const parseListItems = (content: string): string[] => {
    return content
      .split(/\d+\.\s+\*\*/)
      .filter(item => item.trim())
      .map(item => {
        const [title, ...description] = item.split('**');
        return title + (description.length ? description.join('') : '');
      });
  };

  return {
    resumenGeneral: getTagContent('resumen_general'),
    competenciasPrincipales: parseListItems(getTagContent('competencias_principales')),
    areasConocimiento: parseListItems(getTagContent('areas_de_conocimiento_e_intereses')),
    preferenciasEntorno: parseListItems(getTagContent('preferencias_de_entorno_laboral')),
    trayectoriasProfesionales: parseListItems(getTagContent('trayectorias_profesionales_sugeridas')),
    areasDesarrollo: parseListItems(getTagContent('areas_de_desarrollo'))
  };
} 