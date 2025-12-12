import { WordData } from "../types";
import { generateUUID } from "../utils/uuid";

// Get API key from environment variable or fallback
const getApiKey = () => {
  // In browser/Vercel environment, use import.meta.env (Vite's way)
  // Vite replaces import.meta.env.VITE_* at build time
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.GEMINI_API_KEY;
  
  // Log for debugging (only first 10 chars for security)
  if (apiKey) {
    console.log('[Gemini Service] API Key loaded:', `${apiKey.substring(0, 10)}...${apiKey.substring(apiKey.length - 4)}`);
  } else {
    console.warn('[Gemini Service] ⚠️ API Key NOT FOUND in environment variables!');
    console.warn('[Gemini Service] Checked: import.meta.env.VITE_GEMINI_API_KEY =', import.meta.env.VITE_GEMINI_API_KEY);
    console.warn('[Gemini Service] Checked: import.meta.env.GEMINI_API_KEY =', import.meta.env.GEMINI_API_KEY);
    console.warn('[Gemini Service] Using fallback key (may not work if quota exceeded)');
  }
  
  // Fallback to empty string - force using environment variable
  // If no API key is set, throw an error instead of using a leaked key
  if (!apiKey) {
    throw new Error("VITE_GEMINI_API_KEY environment variable is not set. Please configure it in Vercel environment variables.");
  }
  return apiKey;
};

// Use the fastest model for better performance
const TEXT_MODEL = "gemini-2.5-flash"; 

const BASE_URL = "https://generativelanguage.googleapis.com/v1beta";

// Helper function to extract and clean JSON from API response
// Handles cases where JSON might be wrapped in markdown code blocks or have extra text
const extractJSON = (text: string): any => {
  if (!text) {
    throw new Error("Empty response from API");
  }

  // Remove markdown code blocks if present
  let cleaned = text.trim();
  
  // Remove ```json and ``` markers
  cleaned = cleaned.replace(/^```json\s*/i, '');
  cleaned = cleaned.replace(/^```\s*/i, '');
  cleaned = cleaned.replace(/\s*```$/i, '');
  cleaned = cleaned.trim();

  // Try to find JSON object in the text (in case there's extra text before/after)
  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    cleaned = jsonMatch[0];
  }

  try {
    return JSON.parse(cleaned);
  } catch (error: any) {
    console.error('[Gemini Service] JSON Parse Error:');
    console.error('[Gemini Service] Error message:', error.message);
    console.error('[Gemini Service] Original text length:', text.length);
    console.error('[Gemini Service] Cleaned text length:', cleaned.length);
    
    // Extract error position if available
    const positionMatch = error.message.match(/position (\d+)/);
    if (positionMatch) {
      const errorPos = parseInt(positionMatch[1]);
      const start = Math.max(0, errorPos - 100);
      const end = Math.min(cleaned.length, errorPos + 100);
      console.error('[Gemini Service] Error context (around position', errorPos, '):');
      console.error('[Gemini Service]', cleaned.substring(start, end));
      console.error('[Gemini Service]', ' '.repeat(Math.min(100, errorPos - start)) + '^');
    }
    
    // Try to fix common JSON issues
    let fixed = cleaned;
    
    // Fix 1: Remove incomplete trailing content (common when response is truncated)
    // Look for incomplete strings, arrays, or objects at the end
    // More aggressive pattern matching to catch truncated content
    fixed = fixed.replace(/,\s*"[^"]*$/, ''); // Remove incomplete string at end
    fixed = fixed.replace(/,\s*"[^"]*"[^,}\]]*$/, ''); // Remove incomplete string followed by incomplete content
    fixed = fixed.replace(/,\s*\{[^}]*$/, ''); // Remove incomplete object at end
    fixed = fixed.replace(/,\s*\[[^\]]*$/, ''); // Remove incomplete array at end
    
    // More aggressive: remove incomplete array elements (common truncation point)
    // Pattern: comma, whitespace, opening brace, but no closing brace before end
    fixed = fixed.replace(/,\s*\{[^}]*$/, '');
    
    // Pattern: comma, whitespace, opening quote, but string not closed
    fixed = fixed.replace(/,\s*"[^"]*$/, '');
    
    // Pattern: comma followed by incomplete content (no closing bracket/brace)
    // This catches cases where array element starts but is cut off
    // More aggressive: find and remove incomplete array elements
    const incompleteElementPattern = /,\s*\{[^}]*$/;
    if (incompleteElementPattern.test(fixed)) {
      // Find the position where the incomplete element starts
      // Look for the last comma before an incomplete object
      let incompleteStart = -1;
      let inString = false;
      let escapeNext = false;
      
      // Find the start of the incomplete element (the comma before it)
      for (let i = fixed.length - 1; i >= 0; i--) {
        const char = fixed[i];
        
        if (escapeNext) {
          escapeNext = false;
          continue;
        }
        
        if (char === '\\') {
          escapeNext = true;
          continue;
        }
        
        if (char === '"') {
          inString = !inString;
          continue;
        }
        
        if (!inString && char === ',') {
          // Check if this comma is followed by an incomplete object
          let j = i + 1;
          while (j < fixed.length && /\s/.test(fixed[j])) j++;
          if (j < fixed.length && fixed[j] === '{') {
            // Check if this object is complete
            let objDepth = 0;
            let foundClose = false;
            for (let k = j; k < fixed.length; k++) {
              if (fixed[k] === '{') objDepth++;
              else if (fixed[k] === '}') {
                objDepth--;
                if (objDepth === 0) {
                  foundClose = true;
                  break;
                }
              }
            }
            if (!foundClose) {
              // This is an incomplete object, remove it
              incompleteStart = i;
              break;
            }
          }
        }
      }
      
      if (incompleteStart >= 0) {
        // Remove the incomplete element (including the comma)
        fixed = fixed.substring(0, incompleteStart);
        console.log('[Gemini Service] Removed incomplete array element starting at position', incompleteStart);
      }
    }
    
    // Also handle incomplete elements in a different way: find last complete element
    // Look backwards from the end to find the last complete closing brace/bracket
    let lastCompletePos = -1;
    let depth = 0;
    inString = false;
    escapeNext = false;
    
    for (let i = fixed.length - 1; i >= 0; i--) {
        const char = fixed[i];
        
        if (escapeNext) {
          escapeNext = false;
          continue;
        }
        
        if (char === '\\') {
          escapeNext = true;
          continue;
        }
        
        if (char === '"') {
          inString = !inString;
          continue;
        }
        
        if (!inString) {
          if (char === '}') depth++;
          else if (char === '{') {
            depth--;
            if (depth === 0 && lastCompletePos === -1) {
              // Found a complete object, check if it's followed by proper closing
              // Look ahead to see if there's a closing bracket or comma
              let j = i + 1;
              while (j < fixed.length && /\s/.test(fixed[j])) j++;
              if (j < fixed.length && (fixed[j] === ']' || fixed[j] === ',')) {
                lastCompletePos = j;
                break;
              }
            }
          }
        }
      }
      
      if (lastCompletePos > 0) {
        // Remove everything after the last complete element
        fixed = fixed.substring(0, lastCompletePos);
        // If we removed content, make sure we close the array properly
        if (!fixed.endsWith(']')) {
          // Find the last opening bracket and ensure proper closing
          const lastBracket = fixed.lastIndexOf('[');
          if (lastBracket >= 0) {
            // Check if array is properly closed
            let bracketDepth = 0;
            for (let i = lastBracket; i < fixed.length; i++) {
              if (fixed[i] === '[') bracketDepth++;
              else if (fixed[i] === ']') bracketDepth--;
            }
            if (bracketDepth > 0) {
              fixed += ']';
            }
          }
        }
      }
    
    // Fix 2: Try to close unclosed arrays/objects intelligently
    // Count braces and brackets, but be smart about nested structures
    let braceCount = 0;
    let bracketCount = 0;
    let inString = false;
    let escapeNext = false;
    
    for (let i = 0; i < fixed.length; i++) {
      const char = fixed[i];
      
      if (escapeNext) {
        escapeNext = false;
        continue;
      }
      
      if (char === '\\') {
        escapeNext = true;
        continue;
      }
      
      if (char === '"') {
        inString = !inString;
        continue;
      }
      
      if (!inString) {
        if (char === '{') braceCount++;
        else if (char === '}') braceCount--;
        else if (char === '[') bracketCount++;
        else if (char === ']') bracketCount--;
      }
    }
    
    // Remove trailing incomplete elements before closing
    // If we're in the middle of an array element, remove it
    if (bracketCount > 0 || braceCount > 0) {
      // Try to find and remove incomplete trailing content
      const lastComma = fixed.lastIndexOf(',');
      const lastOpenBracket = fixed.lastIndexOf('[');
      const lastOpenBrace = fixed.lastIndexOf('{');
      
      if (lastComma > Math.max(lastOpenBracket, lastOpenBrace)) {
        // There's a trailing comma, might be an incomplete element
        // Try removing everything after the last complete element
        let testFixed = fixed;
        let removed = false;
        
        // Try removing trailing comma and incomplete content
        testFixed = testFixed.replace(/,\s*$/, '');
        if (testFixed !== fixed) {
          fixed = testFixed;
          removed = true;
        }
        
        // If still broken, try removing the last incomplete object/array element
        if (!removed) {
          const match = fixed.match(/(.*),\s*\{[^}]*$/);
          if (match) {
            fixed = match[1];
            removed = true;
          }
        }
        
        if (!removed) {
          const match = fixed.match(/(.*),\s*\[[^\]]*$/);
          if (match) {
            fixed = match[1];
            removed = true;
          }
        }
      }
    }
    
    // Recalculate counts after cleanup
    braceCount = 0;
    bracketCount = 0;
    inString = false;
    escapeNext = false;
    
    for (let i = 0; i < fixed.length; i++) {
      const char = fixed[i];
      if (escapeNext) {
        escapeNext = false;
        continue;
      }
      if (char === '\\') {
        escapeNext = true;
        continue;
      }
      if (char === '"') {
        inString = !inString;
        continue;
      }
      if (!inString) {
        if (char === '{') braceCount++;
        else if (char === '}') braceCount--;
        else if (char === '[') bracketCount++;
        else if (char === ']') bracketCount--;
      }
    }
    
    // Add missing closing brackets (in reverse order)
    if (bracketCount > 0) {
      fixed += ']'.repeat(bracketCount);
      console.log('[Gemini Service] Added', bracketCount, 'missing closing brackets');
    }
    
    // Add missing closing braces
    if (braceCount > 0) {
      fixed += '}'.repeat(braceCount);
      console.log('[Gemini Service] Added', braceCount, 'missing closing braces');
    }
    
    // Fix 3: Remove trailing commas in arrays/objects
    fixed = fixed.replace(/,(\s*[}\]])/g, '$1');
    
    // Try parsing the fixed version
    try {
      console.log('[Gemini Service] Attempting to parse fixed JSON...');
      const parsed = JSON.parse(fixed);
      console.log('[Gemini Service] Successfully parsed fixed JSON!');
      return parsed;
    } catch (fixError: any) {
      console.error('[Gemini Service] Fixed version also failed:', fixError.message);
      
      // Last resort: Try to extract a valid partial JSON
      // Find the last complete object/array and use that
      const lastCompleteBrace = fixed.lastIndexOf('}');
      if (lastCompleteBrace > 0) {
        try {
          const partial = fixed.substring(0, lastCompleteBrace + 1);
          console.log('[Gemini Service] Trying to parse partial JSON (up to last complete object)...');
          return JSON.parse(partial);
        } catch (e) {
          // Ignore
        }
      }
    }
    
    // If all fixes fail, show detailed error
    console.error('[Gemini Service] Full cleaned text:', cleaned);
    throw new Error(`Failed to parse JSON response: ${error.message}. Response length: ${cleaned.length} chars. Preview: ${cleaned.substring(0, 300)}...`);
  }
};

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
    
    const prompt = `Analyze "${input}": If English/Chinese, translate to Japanese. If Japanese, analyze deeply.

Provide: word, reading, romaji, meanings (EN/CN), part of speech, JLPT level, visual_prompt (1-2 sentences for mnemonic image with cultural context), 3-4 example sentences (mix formal/casual with romaji and pinyin), 4-5 related vocabulary, alternative readings, breakdown (grammar, etymology, usage), cultural note.

Return JSON.`;

    const body = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7, // Lower temperature for faster, more consistent responses
        topP: 0.9,
        topK: 40,
        maxOutputTokens: 8192, // Further increased to prevent JSON truncation in production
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
      let errorMessage = `Gemini API Error (${response.status}): ${errorText}`;
      
      // Log detailed error for debugging
      console.error('[Gemini Service] API Error Details:');
      console.error('[Gemini Service] Status:', response.status);
      console.error('[Gemini Service] Status Text:', response.statusText);
      console.error('[Gemini Service] Error Response:', errorText);
      console.error('[Gemini Service] API Key used:', `${apiKey.substring(0, 10)}...${apiKey.substring(apiKey.length - 4)}`);
      console.error('[Gemini Service] URL:', url.replace(apiKey, 'KEY_HIDDEN'));
      
      // Try to parse error JSON for better error message
      try {
        const errorJson = JSON.parse(errorText);
        if (errorJson.error) {
          errorMessage = `Gemini API Error (${response.status}): ${errorJson.error.message || errorText}`;
          console.error('[Gemini Service] Parsed Error:', errorJson.error);
        }
      } catch (e) {
        // Not JSON, use text as is
      }
      
      throw new Error(errorMessage);
  }

    const data = await response.json();
    
    // Log response structure for debugging (but not the full response to avoid console spam)
    const finishReason = data.candidates?.[0]?.finishReason;
    console.log('[Gemini Service] Finish reason:', finishReason);
    
    if (finishReason === 'MAX_TOKENS' || finishReason === 'OTHER') {
      console.warn('[Gemini Service] ⚠️ Response may be truncated! Finish reason:', finishReason);
    }
    
    // Log detailed response structure
    console.log('[Gemini Service] Response structure:', {
      hasCandidates: !!data.candidates,
      candidatesLength: data.candidates?.length || 0,
      finishReason: finishReason,
      firstCandidate: data.candidates?.[0] ? {
        hasContent: !!data.candidates[0].content,
        hasParts: !!data.candidates[0].content?.parts,
        partsLength: data.candidates[0].content?.parts?.length || 0,
        firstPart: data.candidates[0].content?.parts?.[0] ? {
          hasText: !!data.candidates[0].content.parts[0].text,
          textLength: data.candidates[0].content.parts[0].text?.length || 0,
          keys: Object.keys(data.candidates[0].content.parts[0])
        } : null
      } : null
    });
    
    // If no candidates, log the full response for debugging
    if (!data.candidates || data.candidates.length === 0) {
      console.error('[Gemini Service] ⚠️ No candidates in response! Full response:', JSON.stringify(data, null, 2));
    }
    
    // Try multiple ways to extract the text/JSON response
    let jsonText: string | null = null;
    
    // Method 1: Standard text field
    if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
      jsonText = data.candidates[0].content.parts[0].text;
      console.log('[Gemini Service] ✅ Found text in candidates[0].content.parts[0].text');
    }
    // Method 2: Check if response is directly in candidates[0].text
    else if (data.candidates?.[0]?.text) {
      jsonText = data.candidates[0].text;
      console.log('[Gemini Service] ✅ Found text in candidates[0].text');
    }
    // Method 3: Check if response is in the root
    else if (data.text) {
      jsonText = data.text;
      console.log('[Gemini Service] ✅ Found text in data.text');
    }
    // Method 4: Check for functionCall or other response formats
    else if (data.candidates?.[0]?.content?.parts?.[0]?.functionCall) {
      console.warn('[Gemini Service] Response contains functionCall instead of text');
      throw new Error("API returned functionCall instead of text. This may indicate a schema mismatch.");
    }
    // Method 5: Check if the entire response is the JSON (when using responseMimeType: application/json)
    else if (data.candidates?.[0]?.content?.parts?.[0]) {
      const firstPart = data.candidates[0].content.parts[0];
      // If the part itself is an object, try to stringify it
      if (typeof firstPart === 'object' && !firstPart.text) {
        jsonText = JSON.stringify(firstPart);
        console.log('[Gemini Service] ✅ Using entire part as JSON:', jsonText.substring(0, 200));
      }
    }
    // Method 6: Check all parts in all candidates
    else if (data.candidates && data.candidates.length > 0) {
      console.log('[Gemini Service] Searching through all candidates and parts...');
      for (let i = 0; i < data.candidates.length; i++) {
        const candidate = data.candidates[i];
        if (candidate.content?.parts) {
          for (let j = 0; j < candidate.content.parts.length; j++) {
            const part = candidate.content.parts[j];
            if (part.text) {
              jsonText = part.text;
              console.log(`[Gemini Service] ✅ Found text in candidates[${i}].content.parts[${j}].text`);
              break;
            }
          }
          if (jsonText) break;
        }
      }
    }
    
    if (!jsonText) {
      console.error('[Gemini Service] ❌ No text found in response!');
      console.error('[Gemini Service] Full response structure:', JSON.stringify(data, null, 2));
      console.error('[Gemini Service] Response keys:', Object.keys(data));
      if (data.candidates?.[0]) {
        console.error('[Gemini Service] First candidate keys:', Object.keys(data.candidates[0]));
        if (data.candidates[0].content) {
          console.error('[Gemini Service] Content keys:', Object.keys(data.candidates[0].content));
          if (data.candidates[0].content.parts?.[0]) {
            console.error('[Gemini Service] First part keys:', Object.keys(data.candidates[0].content.parts[0]));
            console.error('[Gemini Service] First part:', data.candidates[0].content.parts[0]);
          }
        }
      }
      throw new Error("No text returned from Gemini. Response structure may have changed. Check console for details.");
    }

    // Log text length and preview for debugging
    console.log('[Gemini Service] JSON text length:', jsonText.length);
    console.log('[Gemini Service] JSON text preview (first 500 chars):', jsonText.substring(0, 500));
    console.log('[Gemini Service] JSON text preview (last 500 chars):', jsonText.substring(Math.max(0, jsonText.length - 500)));
    
    // Check if response might be truncated
    if (finishReason === 'MAX_TOKENS') {
      console.warn('[Gemini Service] ⚠️ Response was truncated due to MAX_TOKENS. Text length:', jsonText.length);
    }

    // Extract and parse JSON with error handling
    const parsedData = extractJSON(jsonText);

  return {
      ...parsedData,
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
    
    // Try multiple image generation services for better reliability
    // Primary: Pollinations.ai
    // Fallback: Use placeholder or alternative service
    
    // Primary service - Pollinations.ai with optimized parameters
    const primaryUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=350&height=350&model=flux&nologo=true&seed=${seed}&private=false&fast=true`;
    
    // Alternative endpoint if primary fails
    const alternativeUrl = `https://pollinations.ai/p/${encodedPrompt}?width=350&height=350&model=flux&nologo=true&seed=${seed}`;
    
    // Use primary endpoint
    const imageUrl = primaryUrl;
    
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
      let errorMessage = `Gemini Vision API Error (${response.status}): ${errorText}`;
      
      // Log detailed error for debugging
      console.error('[Gemini Service] Vision API Error Details:');
      console.error('[Gemini Service] Status:', response.status);
      console.error('[Gemini Service] Status Text:', response.statusText);
      console.error('[Gemini Service] Error Response:', errorText);
      console.error('[Gemini Service] API Key used:', `${apiKey.substring(0, 10)}...${apiKey.substring(apiKey.length - 4)}`);
      
      // Try to parse error JSON for better error message
      try {
        const errorJson = JSON.parse(errorText);
        if (errorJson.error) {
          errorMessage = `Gemini Vision API Error (${response.status}): ${errorJson.error.message || errorText}`;
          console.error('[Gemini Service] Parsed Error:', errorJson.error);
        }
      } catch (e) {
        // Not JSON, use text as is
      }
      
      throw new Error(errorMessage);
    }

    const data = await response.json();
    const jsonText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!jsonText) throw new Error("No text returned from Gemini Vision API");

    // Extract and parse JSON with error handling
    const result = extractJSON(jsonText);
    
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
