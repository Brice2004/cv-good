import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "sk-placeholder",
});

export async function generateExperienceDescription(experience: { title: string; company: string; currentDesc?: string }) {
  // If no API key, return the mock
  if (process.env.OPENAI_API_KEY === "sk-placeholder" || !process.env.OPENAI_API_KEY) {
      return "• Conception et développement avec Next.js.\n• Optimisation des performances.\n• Mentorat d'équipes techniques.";
  }

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { 
        role: "system", 
        content: "Tu es un expert en recrutement international (Tech/Business). Ta mission est de réécrire les descriptions de postes pour les rendre plus percutantes, professionnelles et axées sur les résultats (Format bullet points). Utilise des verbes d'action puissants." 
      },
      { 
        role: "user", 
        content: `Améliore cette expérience : Poste: ${experience.title} chez ${experience.company}. Description actuelle : ${experience.currentDesc || "Rien pour l'instant"}. Génère 3 ou 4 points clés.` 
      }
    ],
    temperature: 0.7,
  });

  return response.choices[0].message.content;
}

export async function calculateATSScore(cvData: any) {
    // Logic to calculate score based on data completeness
    let score = 0;
    if (cvData.personal.name) score += 20;
    if (cvData.personal.title) score += 10;
    if (cvData.experiences.length >= 2) score += 30;
    if (cvData.skills.length >= 5) score += 20;
    if (cvData.personal.email && cvData.personal.phone) score += 20;
    
    return Math.min(score, 100);
}
