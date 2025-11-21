import { WordData } from "../types";
import { generateUUID } from "../utils/uuid";

// Get API key from environment variable or fallback
const getApiKey = () => {
  // Check for environment variable first (for production)
  if (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) {
    return process.env.GEMINI_API_KEY;
  }
  // Fallback for development (will be replaced by Vite's define)
  return import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.GEMINI_API_KEY || "AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik";
};

// Upgraded to the latest model you have access to
const TEXT_MODEL = "gemini-2.5-flash"; 

const BASE_URL = "https://generativelanguage.googleapis.com/v1beta";

// Retry helper with exponential backoff
const retryWithBackoff = async <T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 1000
): Promise<T> => {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: any) {
      const isRetryable = error?.message?.includes('503') || error?.message?.includes('429') || error?.message?.includes('UNAVAILABLE');
      
      if (!isRetryable || attempt === maxRetries - 1) {
        throw error;
      }
      
      // Exponential backoff: 1s, 2s, 4s
      const delay = baseDelay * Math.pow(2, attempt);
      console.log(`API temporarily unavailable, retrying in ${delay}ms... (attempt ${attempt + 1}/${maxRetries})`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
  throw new Error("Max retries exceeded");
};

export const analyzeJapanese = async (input: string): Promise<WordData> => {
  return retryWithBackoff(async () => {
    const apiKey = getApiKey();
    const url = `${BASE_URL}/models/${TEXT_MODEL}:generateContent?key=${apiKey}`;
    
    const prompt = `You are an ULTRA-INTELLIGENT Japanese language tutor, cultural specialist, and visual memory expert with deep understanding of Japanese linguistics, culture, and effective language learning methodologies. You think like a master teacher who understands how people learn best.

The user input is: "${input}".

Think deeply about:
- What makes this word challenging for learners?
- What cultural context is essential to understand?
- What memory techniques would work best?
- What common mistakes do learners make?
- How can we make this word unforgettable?
      
    Your mission: Provide the MOST INTELLIGENT, COMPREHENSIVE, and MEMORABLE learning experience possible.
      
    Task:
    1. INTELLIGENT LANGUAGE IDENTIFICATION & TRANSLATION:
       - If input is English/Chinese: Intelligently determine the MOST appropriate Japanese translation considering:
         * Context and common usage
         * Formality level
         * Cultural nuances
         * Most frequently used variant
       - If input is Japanese: Analyze deeply - consider kanji readings, context, and provide the most comprehensive breakdown.
    
    2. INTELLIGENT COMPREHENSIVE ANALYSIS:
       - Provide DEEP linguistic insights, not just surface-level information
       - Explain WHY the word is used in certain contexts
       - Highlight subtle nuances and cultural implications
       - Consider learner's perspective: what's confusing? what's important to remember?
    
    3. CRITICAL: Create an ULTRA-INTELLIGENT "visual_prompt" for mnemonic image generation. This is the MOST IMPORTANT part.
       
       ULTRA-INTELLIGENT Visual Prompt Guidelines:
       - ANALYZE the word's meaning, etymology, kanji components, and cultural significance FIRST
       - For abstract concepts: Create vivid, emotionally resonant scenes that connect to the concept's essence
       - For emotions/feelings: Use culturally appropriate symbols, colors, and scenes that Japanese learners would recognize
       - For actions: Show the action in a culturally authentic Japanese context with relevant cultural elements
       - For nouns: Choose the MOST iconic, culturally representative version that Japanese people would immediately recognize
       - Consider: Kanji etymology, cultural associations, seasonal relevance, traditional vs modern contexts
       - Use MEMORY TECHNIQUES: visual puns, associations, cultural symbols that aid memorization
       - Include SPECIFIC Japanese cultural elements: traditional architecture, seasonal items, cultural practices
       - Think like a memory expert: What visual would make this word UNFORGETTABLE?
       - Consider the word's kanji components and create visual connections if helpful
       
       Examples of INTELLIGENT visual prompts:
       - "美味しい" (delicious) -> "A beautifully arranged Japanese bento box with colorful sushi, tempura, and pickled vegetables on a wooden tray, steam rising, soft natural lighting, minimalist Japanese aesthetic"
       - "走る" (to run) -> "Dynamic silhouette of a person running at sunset on a Japanese temple path, cherry blossoms in motion blur, energetic and vibrant"
       - "寒い" (cold) -> "A cozy Japanese kotatsu table with a warm blanket, hot tea, and snow falling outside a traditional window, contrasting warmth and cold"
       - "愛" (love) -> "Two origami cranes intertwined on a red heart-shaped background, soft pink cherry blossom petals floating, gentle and romantic"
       - "勉強" (study) -> "A clean Japanese desk with traditional calligraphy brush, open textbook with hiragana characters, warm desk lamp, peaceful study atmosphere"
       
       The visual_prompt should be 1-2 sentences, rich in visual details, and optimized for AI image generation.
    
    INTELLIGENT Guidelines:
    
    - "sentences": Generate 3-4 INTELLIGENTLY crafted example sentences:
      * Mix of formal and casual to show real-world usage
      * "Casual" sentences: MUST sound like ACTUAL spoken Japanese between friends. Use natural contractions (じゃない→じゃん, してしまう→しちゃう), sentence-final particles (ね, よ, さ, だよね), and casual speech patterns
      * "Formal" sentences: Show proper business/academic Japanese
      * Choose sentences that highlight DIFFERENT uses and contexts of the word
      * Make sentences PRACTICAL and MEMORABLE - situations learners might actually encounter
      * "romaji": REQUIRED - Complete, accurate romanized version
      * "pinyin": REQUIRED - Complete pinyin with tone marks (ā, á, ǎ, à) - must be 100% accurate
    
    - "Related Vocabulary": INTELLIGENTLY select 4-5 words that are:
      * Semantically related (synonyms, antonyms, related concepts)
      * Commonly used together or in similar contexts
      * Helpful for building vocabulary networks
      * Include different difficulty levels when appropriate
      * Explain the relationship type (synonym, antonym, compound, etc.)
    
    - "Alternative Readings": List ALL common pronunciations (On'yomi, Kun'yomi, special readings)
      * Explain when each reading is used
      * Include frequency information if relevant
    
    - "breakdown": Provide DEEP, INTELLIGENT explanation:
      * Grammar structure and why it's used this way
      * Kanji etymology and component meanings (if applicable)
      * Cultural context and usage nuances
      * Common mistakes learners make and how to avoid them
      * When to use vs when NOT to use this word
      * Make it ENGAGING and MEMORABLE, not just dry facts
    
    - "cultural_note": Share FASCINATING cultural insights:
      * Historical background if relevant
      * Cultural significance and associations
      * How Japanese people actually use this word in daily life
      * Interesting facts or stories related to the word
      * Seasonal or cultural context if applicable
    
    - "visual_prompt": MUST be ultra-detailed, culturally authentic, and optimized for creating unforgettable learning images.
    
    Return JSON.`;

    const body = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            word: { type: "STRING", description: "The Japanese Word/Kanji" },
            reading: { type: "STRING", description: "Primary Hiragana/Katakana reading" },
            romaji: { type: "STRING", description: "Romaji for primary reading" },
            alternative_readings: { 
              type: "ARRAY", 
              items: { type: "STRING" }, 
              description: "List of other common readings. Max 3." 
            },
            meaning_en: { type: "STRING", description: "English definition (short)" },
            meaning_zh: { type: "STRING", description: "Chinese definition (short)" },
            part_of_speech: { type: "STRING", description: "Noun, Verb, etc." },
            jlpt_level: { type: "STRING", description: "N5-N1" },
            visual_prompt: { 
              type: "STRING", 
              description: "ULTRA-INTELLIGENT visual description for mnemonic image generation. Analyze the word's meaning, kanji components, cultural significance, and etymology first. Create a vivid, culturally authentic, and unforgettable visual that uses memory techniques (visual puns, associations, cultural symbols). Include specific Japanese cultural elements (traditional architecture, seasonal items, cultural practices). Should be 1-2 sentences with rich details about colors, textures, settings, lighting, composition, and cultural context. Must be optimized for creating the most memorable learning image possible." 
            },
            sentences: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  japanese: { 
                    type: "STRING", 
                    description: "Natural, authentic Japanese sentence showing practical usage in real contexts. Mix formal and casual examples." 
                  },
                  romaji: { 
                    type: "STRING", 
                    description: "Complete, accurate romaji (romanized Japanese) for the entire sentence. Must be 100% correct." 
                  },
                  english: { 
                    type: "STRING", 
                    description: "Natural English translation that captures the meaning and nuance, not literal word-for-word." 
                  },
                  chinese: { 
                    type: "STRING", 
                    description: "Natural Chinese translation that captures the meaning and nuance." 
                  },
                  pinyin: { 
                    type: "STRING", 
                    description: "Complete pinyin with tone marks (ā, á, ǎ, à) for the Chinese translation. Must be 100% accurate with proper tone marks." 
                  },
                  type: { 
                    type: "STRING", 
                    enum: ['formal', 'casual', 'idiom'], 
                    description: "The tone/register of the sentence. 'casual' should sound like real spoken Japanese between friends." 
                  }
                }
              }
            },
            related_vocabulary: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  word: { 
                    type: "STRING", 
                    description: "Related Japanese word that is semantically connected or commonly used together" 
                  },
                  reading: { 
                    type: "STRING", 
                    description: "Hiragana/Katakana reading of the related word" 
                  },
                  meaning: { 
                    type: "STRING", 
                    description: "English meaning/translation of the related word" 
                  },
                  type: { 
                    type: "STRING", 
                    description: "Relationship type: Synonym, Antonym, Compound, Related Concept, Commonly Used Together, etc." 
                  }
                }
              }
            },
            breakdown: { 
              type: "STRING", 
              description: "Deep, intelligent, and engaging explanation covering grammar structure, kanji etymology (if applicable), cultural context, usage nuances, common learner mistakes, and when to use vs when not to use. Make it memorable and helpful, not just dry facts." 
            },
            cultural_note: { 
              type: "STRING", 
              description: "Fascinating cultural insights including historical background, cultural significance, how Japanese people actually use this word in daily life, interesting facts or stories, and seasonal/cultural context if applicable." 
            },
          },
          required: ["word", "reading", "romaji", "meaning_en", "meaning_zh", "sentences", "breakdown", "visual_prompt"]
        }
      }
    };

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Gemini API Error (${response.status}): ${errorText}`);
    }

    const data = await response.json();
    const jsonText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!jsonText) throw new Error("No text returned from Gemini");

    return {
      ...JSON.parse(jsonText),
      id: generateUUID(),
      timestamp: Date.now()
    };
  });
};

// Image cache to avoid regenerating same images
const imageCache = new Map<string, string>();

export const generateMnemonicImage = async (
  word: string, 
  visualPrompt: string, 
  partOfSpeech?: string,
  culturalNote?: string,
  wordId?: string
): Promise<string> => {
  try {
    // Check cache first - use wordId if available, otherwise use word+prompt hash
    const cacheKey = wordId || `${word}-${visualPrompt.substring(0, 50)}`;
    if (imageCache.has(cacheKey)) {
      return imageCache.get(cacheKey)!;
    }
    
    // Use a stable seed based on word for consistency (unless regenerating)
    // This allows caching while still allowing regeneration when needed
    const seed = wordId ? 
      (wordId.split('-').reduce((acc, val) => acc + parseInt(val, 16) || 0, 0) % 1000000) :
      (Date.now() + Math.floor(Math.random() * 10000));
    
    // Intelligent style selection based on part of speech
    let styleEnhancement = "";
    if (partOfSpeech) {
      const pos = partOfSpeech.toLowerCase();
      if (pos.includes('verb') || pos.includes('動詞')) {
        styleEnhancement = "dynamic action scene, movement, energy, ";
      } else if (pos.includes('adjective') || pos.includes('形容詞')) {
        styleEnhancement = "expressive mood, emotional atmosphere, sensory details, ";
      } else if (pos.includes('noun') || pos.includes('名詞')) {
        styleEnhancement = "clear object focus, detailed subject, prominent centerpiece, ";
      }
    }
    
    // Add cultural context if available (shortened for faster generation)
    let culturalContext = "";
    if (culturalNote) {
      culturalContext = `, Japanese cultural elements: ${culturalNote.substring(0, 60)}`;
    }
    
    // Optimized prompt - shorter but still effective
    const enhancedPrompt = `${visualPrompt}${culturalContext}, 
      ${styleEnhancement}
      Japanese aesthetic, minimalist, soft lighting, warm colors, 
      high quality illustration, white background, educational visual`;
    
    const encodedPrompt = encodeURIComponent(enhancedPrompt);
    
    // Optimized parameters for faster generation:
    // - Smaller size (400x400 instead of 512x512) for faster loading
    // - Remove enhance=true for faster generation
    // - Use faster model if available, or keep flux but optimize
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=400&height=400&model=flux&nologo=true&seed=${seed}&private=false`;
    
    // Cache the URL
    imageCache.set(cacheKey, imageUrl);
    
    // Limit cache size to prevent memory issues
    if (imageCache.size > 100) {
      const firstKey = imageCache.keys().next().value;
      imageCache.delete(firstKey);
    }
    
    return imageUrl;
  } catch (e) {
    console.warn("Image generation error", e);
    return "";
  }
};

export const generateAudio = async (text: string): Promise<string> => {
  // Directly return the URL. The frontend will handle playing it via new Audio(url)
  // Using encodeURIComponent to handle Japanese characters correctly
  return `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=ja&client=tw-ob`;
};

// Image recognition and translation using Gemini Vision API
export const analyzeImage = async (imageBase64: string, mimeType: string): Promise<WordData> => {
  return retryWithBackoff(async () => {
    const apiKey = getApiKey();
    const url = `${BASE_URL}/models/${TEXT_MODEL}:generateContent?key=${apiKey}`;
    
    const prompt = `You are an EXPERT Japanese language tutor with advanced image recognition and OCR capabilities. 

Analyze this image and identify ALL Japanese text visible in it. For each Japanese word/phrase found:

1. Extract the Japanese text accurately (kanji, hiragana, katakana)
2. Provide comprehensive analysis for EACH word/phrase found
3. If multiple words are found, prioritize the most prominent or important ones
4. Consider context from the image to provide better translations

For each identified word/phrase, provide the same comprehensive analysis as you would for text input:
- Word, reading, romaji, meanings (EN/CN)
- Part of speech, JLPT level
- Visual prompt for mnemonic image
- Example sentences (formal/casual)
- Related vocabulary
- Breakdown and cultural notes

If the image contains sentences or phrases, break them down word by word and provide analysis for each.

Return JSON with an array of word analyses if multiple words are found, or a single word analysis if one word is found.`;

    const body = {
      contents: [{
        parts: [
          {
            text: prompt
          },
          {
            inline_data: {
              mime_type: mimeType,
              data: imageBase64
            }
          }
        ]
      }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            words: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  word: { type: "STRING" },
                  reading: { type: "STRING" },
                  romaji: { type: "STRING" },
                  alternative_readings: { type: "ARRAY", items: { type: "STRING" } },
                  meaning_en: { type: "STRING" },
                  meaning_zh: { type: "STRING" },
                  part_of_speech: { type: "STRING" },
                  jlpt_level: { type: "STRING" },
                  visual_prompt: { type: "STRING" },
                  sentences: {
                    type: "ARRAY",
                    items: {
                      type: "OBJECT",
                      properties: {
                        japanese: { type: "STRING" },
                        romaji: { type: "STRING" },
                        english: { type: "STRING" },
                        chinese: { type: "STRING" },
                        pinyin: { type: "STRING" },
                        type: { type: "STRING", enum: ['formal', 'casual', 'idiom'] }
                      }
                    }
                  },
                  related_vocabulary: {
                    type: "ARRAY",
                    items: {
                      type: "OBJECT",
                      properties: {
                        word: { type: "STRING" },
                        reading: { type: "STRING" },
                        meaning: { type: "STRING" },
                        type: { type: "STRING" }
                      }
                    }
                  },
                  breakdown: { type: "STRING" },
                  cultural_note: { type: "STRING" }
                },
                required: ["word", "reading", "romaji", "meaning_en", "meaning_zh", "sentences", "breakdown", "visual_prompt"]
              }
            },
            image_context: { 
              type: "STRING", 
              description: "Brief description of what's in the image to provide context" 
            }
          },
          required: ["words"]
        }
      }
    };

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Gemini Vision API Error (${response.status}): ${errorText}`);
    }

    const data = await response.json();
    const jsonText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!jsonText) throw new Error("No text returned from Gemini Vision API");

    const result = JSON.parse(jsonText);
    
    // Return the first word found, or merge all words if multiple
    if (result.words && result.words.length > 0) {
      return {
        ...result.words[0],
        id: generateUUID(),
        timestamp: Date.now()
      };
    }
    
    throw new Error("No Japanese text found in image");
  });
};

// PDF text extraction and translation (simplified - would need PDF.js for full implementation)
export const analyzePDF = async (pdfText: string): Promise<WordData[]> => {
  // Split PDF text into sentences/words and analyze each
  // This is a simplified version - full implementation would use PDF.js
  const words = pdfText.split(/\s+/).filter(w => w.length > 0);
  const results: WordData[] = [];
  
  // Analyze first few words (to avoid too many API calls)
  for (const word of words.slice(0, 5)) {
    try {
      const result = await analyzeJapanese(word);
      results.push(result);
    } catch (e) {
      console.warn(`Failed to analyze word: ${word}`, e);
    }
  }
  
  return results;
};
