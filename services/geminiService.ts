
import { GoogleGenAI, Type } from "@google/genai";
import { SEOResult, GroundingSource } from "../types";

// Using gemini-3-pro-preview for complex reasoning about human search intent and funnel logic
const MODEL_NAME = 'gemini-3-pro-preview';

export const analyzeYouTubeSEO = async (topic: string, currentTitle?: string, videoUrl?: string, currentTags?: string): Promise<SEOResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    CRITICAL MISSION: PUSH VIDEO FROM RANK #30 TO TOP 5. 
    TARGET SCORE: 100/100 SEO.
    CONTEXT YEAR: 2026.
    
    TOPIC: "${topic}"
    CURRENT TITLE: "${currentTitle || 'N/A'}"
    USER'S PRESENT TAGS: "${currentTags || 'N/A'}"

    1. LIVE COMPETITOR SCRAPING (googleSearch):
       - Search for the current TOP 5 ranking videos for "${topic}" in 2026.
       - Identify the "Elite Tags" competitors are using.
       - EXPLOIT THE GAP: Find keywords with high intent (Funnel Step 2 & 3) that competitors are NOT fully utilizing.

    2. TRENDING & RISING KEYWORDS (MANDATORY):
       - Identify 5-8 keywords gaining massive traction (Breakout status) in 2026 related to "${topic}".
       - These should be "fresh" terms that people are starting to search for but competition is still low.

    3. HUMAN SEARCH FUNNEL LOGIC:
       - FUNNEL STEP 1 (Broad): Main topic.
       - FUNNEL STEP 2 (Intent): Search with action words.
       - FUNNEL STEP 3 (Deep): Ultra-specific long-tail queries.

    4. COMPETITOR INTELLIGENCE:
       - List the top tags extracted from competitors.
       - Analyze overlap and highlight "Gap Opportunities".

    5. SEARCH INTENT ANALYSIS:
       - Categorize as 'Informational', 'Navigational', 'Transactional', or 'Commercial'.

    6. QUADRUPLE MATCH SYNC:
       - TITLE, DESCRIPTION, TAGS, and HASHTAGS must all lead with the Top 3 keywords.

    Return the result in structured JSON. Ensure 2026 context is maintained throughout.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestedTitles: { type: Type.ARRAY, items: { type: Type.STRING } },
            optimizedDescription: { type: Type.STRING },
            hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
            tags: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  text: { type: Type.STRING },
                  volume: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
                  competition: { type: Type.INTEGER },
                  rankPotential: { type: Type.INTEGER },
                  isRanked: { type: Type.BOOLEAN },
                  isHighVolumeRanked: { type: Type.BOOLEAN }
                },
                required: ["text", "volume", "competition", "rankPotential"]
              }
            },
            tagAudit: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  tag: { type: Type.STRING },
                  action: { type: Type.STRING, enum: ["Priority #1", "Priority #2-5", "Keep", "Replace", "Remove"] },
                  reason: { type: Type.STRING }
                },
                required: ["tag", "action", "reason"]
              }
            },
            trendingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            competitorInsights: { type: Type.STRING },
            thumbnailAnalysis: {
              type: Type.OBJECT,
              properties: {
                visualScore: { type: Type.INTEGER },
                pros: { type: Type.ARRAY, items: { type: Type.STRING } },
                cons: { type: Type.ARRAY, items: { type: Type.STRING } },
                recommendation: { type: Type.STRING }
              },
              required: ["visualScore", "pros", "cons", "recommendation"]
            },
            competitorIntelligence: {
              type: Type.OBJECT,
              properties: {
                topCompetitorTags: { type: Type.ARRAY, items: { type: Type.STRING } },
                overlapAnalysis: { type: Type.STRING },
                gapOpportunities: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { text: { type: Type.STRING }, volume: { type: Type.STRING }, rankPotential: { type: Type.NUMBER } } } }
              },
              required: ["topCompetitorTags", "overlapAnalysis", "gapOpportunities"]
            },
            keywordSynergy: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  keyword: { type: Type.STRING },
                  titleDensity: { type: Type.NUMBER },
                  descriptionDensity: { type: Type.NUMBER },
                  tagPresence: { type: Type.BOOLEAN },
                  status: { type: Type.STRING }
                },
                required: ["keyword", "titleDensity", "descriptionDensity", "tagPresence", "status"]
              }
            },
            searchIntentAnalysis: {
              type: Type.OBJECT,
              properties: {
                intentType: { type: Type.STRING, enum: ['Informational', 'Navigational', 'Transactional', 'Commercial'] },
                description: { type: Type.STRING },
                alignmentStrategy: { type: Type.STRING }
              },
              required: ["intentType", "description", "alignmentStrategy"]
            },
            checklist: {
              type: Type.OBJECT,
              properties: {
                tagCount: { type: Type.NUMBER },
                tripledKeywords: { type: Type.NUMBER },
                keywordsInTitle: { type: Type.NUMBER },
                keywordsInDescription: { type: Type.NUMBER },
                tagVolume: { type: Type.NUMBER },
                rankedTags: { type: Type.NUMBER },
                highVolumeRankedTags: { type: Type.NUMBER }
              },
              required: ["tagCount", "tripledKeywords", "keywordsInTitle", "keywordsInDescription", "tagVolume", "rankedTags", "highVolumeRankedTags"]
            },
            seoScore: { type: Type.NUMBER }
          },
          required: ["suggestedTitles", "optimizedDescription", "hashtags", "tags", "tagAudit", "trendingKeywords", "competitorInsights", "thumbnailAnalysis", "competitorIntelligence", "keywordSynergy", "searchIntentAnalysis", "checklist", "seoScore"]
        }
      },
    });

    const jsonStr = response.text?.trim() || '{}';
    const resultData = JSON.parse(jsonStr);
    const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
    const groundingChunks = groundingMetadata?.groundingChunks || [];
    const sources: GroundingSource[] = groundingChunks
      .filter((chunk: any) => chunk.web)
      .map((chunk: any) => ({
        title: chunk.web.title || 'Source',
        uri: chunk.web.uri
      }));

    return { ...resultData, searchGroundingSources: sources };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
