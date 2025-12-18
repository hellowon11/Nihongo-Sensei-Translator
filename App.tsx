import React, { useState, useRef, useEffect } from 'react';
import { analyzeJapanese, generateMnemonicImage, generateAudio } from './services/geminiService';
import { decodeAudioData } from './services/audioUtils';
import { notebookAPI, historyAPI, userAPI } from './services/notebookAPI';
import { WordData, AppStatus } from './types';

// --- Icons ---
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const BookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const BookmarkIcon = ({ filled = false }: { filled?: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill={filled ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
  </svg>
);

const StudyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
  </svg>
);

const VolumeIcon = ({ size = 6 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`h-${size} w-${size}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
  </svg>
);

const DeleteIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const PlayCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const RefreshIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
  </svg>
);

const ArrowLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
  </svg>
);

const ShareIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
  </svg>
);


// --- Helper Functions ---
const getJapanesePOS = (pos: string): string => {
  const normalized = pos ? pos.toLowerCase().trim() : '';
  if (normalized.includes('ichidan')) return '一段動詞';
  if (normalized.includes('godan')) return '五段動詞';
  if (normalized.includes('suru')) return 'サ行変格活用';
  if (normalized.includes('noun')) return '名詞';
  if (normalized.includes('i-adj')) return 'い形容詞';
  if (normalized.includes('na-adj')) return 'な形容詞';
  if (normalized.includes('adverb')) return '副詞';
  if (normalized.includes('particle')) return '助詞';
  if (normalized.includes('phrase')) return 'フレーズ';
  if (normalized.includes('expression')) return '表現';
  if (normalized.includes('verb')) return '動詞';
  if (normalized.includes('adjective')) return '形容詞';
  return pos || '言葉';
};

// Expanded vocabulary pool for Popular Topics
const VOCABULARY_POOL = [
    { label: 'Greeting', word: 'こんにちは' },
    { label: 'Food', word: '美味しい' },
    { label: 'Travel', word: '切符' },
    { label: 'Love', word: '愛してる' },
    { label: 'Nature', word: '桜' },
    { label: 'Slang', word: 'ヤバい' },
    { label: 'Family', word: '家族' },
    { label: 'Time', word: '時間' },
    { label: 'Weather', word: '天気' },
    { label: 'School', word: '学校' },
    { label: 'Work', word: '仕事' },
    { label: 'Health', word: '健康' },
    { label: 'Shopping', word: '買い物' },
    { label: 'Transport', word: '電車' },
    { label: 'Emotion', word: '嬉しい' },
    { label: 'Color', word: '赤' },
    { label: 'Animal', word: '猫' },
    { label: 'Body', word: '手' },
    { label: 'Number', word: '一' },
    { label: 'Direction', word: '右' },
    { label: 'Action', word: '行く' },
    { label: 'Adjective', word: '大きい' },
    { label: 'Question', word: '何' },
    { label: 'Location', word: 'ここ' },
    { label: 'Food', word: '寿司' },
    { label: 'Drink', word: '水' },
    { label: 'Sport', word: '野球' },
    { label: 'Music', word: '音楽' },
    { label: 'Book', word: '本' },
    { label: 'Friend', word: '友達' }
];

// Function to randomly select 6 items from the pool
const getRandomSuggestions = (): typeof VOCABULARY_POOL => {
    const shuffled = [...VOCABULARY_POOL].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 6);
};

// --- Components ---

export const App: React.FC = () => {
  // User State
  const [userId, setUserId] = useState<string | null>(null);
  const [username, setUsername] = useState<string>('');
  const [showLogin, setShowLogin] = useState(true);

  // Tab State
  const [activeTab, setActiveTab] = useState<'search' | 'history' | 'notebook' | 'study'>('search');

  // Data State
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [currentData, setCurrentData] = useState<WordData | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [mainAudioBuffer, setMainAudioBuffer] = useState<AudioBuffer | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Interaction State
  const [isFlipped, setIsFlipped] = useState(false);

  // Separate search history (all searches) and notebook (saved items)
  const [searchHistory, setSearchHistory] = useState<WordData[]>([]);
  const [notebook, setNotebook] = useState<WordData[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  // Study Mode State
  const [studyIndex, setStudyIndex] = useState(0);
  const [studyFlipped, setStudyFlipped] = useState(false);

  // Popular Topics - Random suggestions that change on page load
  const [suggestions, setSuggestions] = useState<typeof VOCABULARY_POOL>(() => getRandomSuggestions());

  // Audio Playback State
  const [isPlayingMain, setIsPlayingMain] = useState(false);
  const [playingSentenceIdx, setPlayingSentenceIdx] = useState<number | null>(null);
  const [loadingSentenceAudioIdx, setLoadingSentenceAudioIdx] = useState<number | null>(null);
  const [isPlayingEnglish, setIsPlayingEnglish] = useState(false);
  const [isPlayingChinese, setIsPlayingChinese] = useState(false);

  // Caches
  const audioContextRef = useRef<AudioContext | null>(null);
  const sentenceAudioCache = useRef<Map<string, AudioBuffer>>(new Map());
  
  // Load user from localStorage on mount
  useEffect(() => {
    const savedUserId = localStorage.getItem('nihongo-user-id');
    const savedUsername = localStorage.getItem('nihongo-username');
    if (savedUserId && savedUsername) {
      setUserId(savedUserId);
      setUsername(savedUsername);
      setShowLogin(false);
    }
    
    // Check for shared word in URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const sharedWord = urlParams.get('word');
    if (sharedWord) {
      // Decode and set the word for auto-search after login
      const decodedWord = decodeURIComponent(sharedWord);
      setInput(decodedWord);
      // Auto-search will happen after user is loaded
    }
  }, []);

  // Load speech synthesis voices on mount
  useEffect(() => {
    if ('speechSynthesis' in window) {
      // Load voices immediately if available
      const loadVoices = () => {
        window.speechSynthesis.getVoices();
      };
      
      loadVoices();
      
      // Some browsers load voices asynchronously
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }
  }, []);

  // Auto-search shared word from URL after user is loaded
  useEffect(() => {
    if (!userId) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const sharedWord = urlParams.get('word');
    if (sharedWord) {
      const decodedWord = decodeURIComponent(sharedWord);
      // Small delay to ensure UI is ready
      setTimeout(() => {
        handleSearch(undefined, decodedWord);
        // Clean URL after loading
        window.history.replaceState({}, '', window.location.pathname);
      }, 500);
    }
  }, [userId]);

  // Load data when user is set
  useEffect(() => {
    if (!userId) return;

    const loadData = async () => {
      try {
        // Load notebook
        const notebookData = await notebookAPI.getAll(userId);
        setNotebook(notebookData);

        // Load search history from backend
        const historyData = await historyAPI.getAll(userId);
        // Merge with localStorage to avoid data loss
        const saved = localStorage.getItem('nihongo-search-history');
        let localHistory: WordData[] = [];
        if (saved) {
          try {
            localHistory = JSON.parse(saved);
          } catch (e) {
            console.error("Failed to parse search history", e);
          }
        }
        
        // Merge backend and local, deduplicate by id
        const mergedHistory = [...historyData];
        const existingIds = new Set(historyData.map(item => item.id));
        localHistory.forEach(item => {
          if (!existingIds.has(item.id)) {
            mergedHistory.push(item);
          }
        });
        
        // Sort by timestamp (newest first)
        mergedHistory.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
        
        setSearchHistory(mergedHistory);
        
        // Sync merged data back to backend if there were local items
        if (localHistory.length > 0 && historyData.length !== mergedHistory.length) {
          await historyAPI.sync(userId, mergedHistory);
        }
      } catch (e) {
        console.error("Failed to load data", e);
        // Fallback to localStorage
        const saved = localStorage.getItem('nihongo-search-history');
        if (saved) {
          try {
            setSearchHistory(JSON.parse(saved));
          } catch (err) {
            console.error("Failed to parse search history", err);
          }
        }
      }
    };

    loadData();
  }, [userId]);

  // Sync search history to backend when it changes (debounced)
  useEffect(() => {
    if (!userId) return;

    // Always save to localStorage as backup
    localStorage.setItem('nihongo-search-history', JSON.stringify(searchHistory));

    // Sync to backend with debounce
    if (searchHistory.length === 0) return;

    const syncHistory = async () => {
      try {
        await historyAPI.sync(userId, searchHistory);
      } catch (e) {
        console.error("Failed to sync history", e);
        // localStorage backup already saved above
      }
    };

    // Debounce sync to avoid too many requests
    const timeoutId = setTimeout(syncHistory, 2000);
    return () => clearTimeout(timeoutId);
  }, [searchHistory, userId]);

  useEffect(() => {
    if (notebook.length > 0 && studyIndex >= notebook.length) {
      setStudyIndex(0);
    }
  }, [notebook.length, studyIndex]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      alert('Please enter a username');
      return;
    }

    try {
      console.log(`[App] Starting login for: ${username.trim()}`);
      const user = await userAPI.createOrGet(username.trim());
      console.log(`[App] Login successful, user data:`, user);
      
      setUserId(user.userId);
      setUsername(user.username);
      setShowLogin(false);
      localStorage.setItem('nihongo-user-id', user.userId);
      localStorage.setItem('nihongo-username', user.username);
      
      console.log(`[App] User logged in successfully: ${user.userId}`);
    } catch (e: any) {
      console.error("[App] Login failed:", e);
      console.error("[App] Error details:", {
        message: e.message,
        stack: e.stack,
        name: e.name
      });
      
      // Show more detailed error message
      const errorMsg = e.message || "Failed to login. Please try again.";
      alert(`Login failed: ${errorMsg}\n\nPlease check:\n1. Network connection\n2. Vercel deployment status\n3. Browser console for details`);
    }
  };

  const handleLogout = () => {
    setUserId(null);
    setUsername('');
    setShowLogin(true);
    setSearchHistory([]);
    setNotebook([]);
    setCurrentData(null);
    // Clear localStorage
    localStorage.removeItem('nihongo-user-id');
    localStorage.removeItem('nihongo-username');
    localStorage.removeItem('nihongo-search-history');
    setNotebook([]);
    localStorage.removeItem('nihongo-user-id');
    localStorage.removeItem('nihongo-username');
  };

  const getAudioContext = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }
    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }
    return audioContextRef.current;
  };

  const addToSearchHistory = (item: WordData) => {
    setSearchHistory(prev => {
      const filtered = prev.filter(h => h.id !== item.id);
      return [item, ...filtered];
    });
  };

  const saveToNotebook = async (item: WordData) => {
    if (!userId) {
      alert("Please login first");
      return;
    }
    setIsSaving(true);
    try {
      const isSaved = isInNotebook(item.id);
      
      if (isSaved) {
        // Remove from notebook if already saved
        await notebookAPI.remove(userId, item.id);
        setNotebook(prev => prev.filter(h => h.id !== item.id));
      } else {
        // Add to notebook if not saved
        await notebookAPI.add(userId, item);
        setNotebook(prev => {
          const filtered = prev.filter(h => h.id !== item.id);
          return [item, ...filtered];
        });
      }
    } catch (e) {
      console.error("Failed to toggle notebook", e);
      alert("Failed to update notebook. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const shareWord = async (word: WordData) => {
    // Homepage URL only - no parameters
    const shareUrl = 'https://nihongosensei.vercel.app/';
    
    // Build concise English-only share text
    let shareText = `🇯🇵 ${word.word} (${word.reading})\n`;
    shareText += `📖 ${word.romaji}\n\n`;
    shareText += `Meaning: ${word.meaning_en}\n\n`;
    
    // Add example if available
    if (word.sentences && word.sentences.length > 0) {
      const example = word.sentences[0];
      shareText += `Example:\n${example.japanese}\n${example.english}\n\n`;
    }
    
    // Brief app promotion
    shareText += `✨ Learn Japanese with Nihongo Sensei\n`;
    shareText += `AI-powered learning • Visual mnemonics • Study mode\n\n`;
    shareText += shareUrl;
    
    // Try native share API first (mobile)
    if (navigator.share) {
      try {
        await navigator.share({ 
          text: shareText,
          title: `${word.word} - Japanese Learning`
        });
        return;
      } catch (e) {
        // User cancelled or error, fall through to clipboard
        if ((e as Error).name !== 'AbortError') {
          console.error("Share failed", e);
        }
      }
    }
    
    // Fallback: copy to clipboard
    try {
      await navigator.clipboard.writeText(shareText);
      alert('Copied to clipboard!');
    } catch (e) {
      console.error("Clipboard copy failed", e);
      alert('Failed to share. Please try again.');
    }
  };

  const removeFromNotebook = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!userId) return;
    try {
      await notebookAPI.remove(userId, id);
      setNotebook(prev => prev.filter(h => h.id !== id));
    } catch (e) {
      console.error("Failed to remove from notebook", e);
      alert("Failed to remove from notebook. Please try again.");
    }
  };

  const isInNotebook = (id: string) => {
    return notebook.some(item => item.id === id);
  };

  const generateImage = async (word: WordData, forceRegenerate: boolean = false) => {
    setIsGeneratingImage(true);
    if (forceRegenerate) {
      setImageUrl(null); 
    }
    setImageError(null);
    try {
      // Use visual_prompt for correct object generation, fallback to meaning
      const prompt = word.visual_prompt || word.meaning_en;
      // Pass additional context for more intelligent image generation
      // Pass wordId for caching (null if regenerating)
      const url = await generateMnemonicImage(
        word.word, 
        prompt, 
        word.part_of_speech,
        word.cultural_note,
        forceRegenerate ? undefined : word.id // Use cache unless regenerating
      );
      
      // Preload image for faster display - start loading immediately
      if (url) {
        // Set URL immediately to start loading
        setImageUrl(url);
        
        // Preload in background for faster display with retry mechanism
        const img = new Image();
        let retryCount = 0;
        const maxRetries = 2;
        
        const loadImage = (imageUrl: string, isRetry: boolean = false) => {
          img.onload = () => {
            setIsGeneratingImage(false);
            setImageError(null);
          };
          img.onerror = () => {
            retryCount++;
            if (retryCount <= maxRetries && !isRetry) {
              // Try alternative endpoint first
              const altUrl = imageUrl.replace('image.pollinations.ai', 'pollinations.ai').replace('/prompt/', '/p/');
              setTimeout(() => {
                loadImage(altUrl, true);
              }, 1000);
            } else if (retryCount <= maxRetries + 1) {
              // Retry with cache-busting parameter
              setTimeout(() => {
                const retryUrl = imageUrl.includes('?') 
                  ? `${imageUrl.split('?')[0]}?${imageUrl.split('?')[1]}&retry=${retryCount}&t=${Date.now()}`
                  : `${imageUrl}?retry=${retryCount}&t=${Date.now()}`;
                loadImage(retryUrl, true);
              }, 1000 * retryCount);
            } else {
              // All retries failed - show error but don't block the app
              setImageError("Image service temporarily unavailable");
              setIsGeneratingImage(false);
              // Keep imageUrl set so user can still see the card, just without image
            }
          };
          img.src = imageUrl;
        };
        
        loadImage(url);
      } else {
        setImageError("Image unavailable");
        setIsGeneratingImage(false);
      }
    } catch (e: any) {
      console.error("Image generation failed", e);
      // Handle quota errors (429)
      const errString = typeof e === 'object' ? JSON.stringify(e) : String(e);
      if (errString.includes('429') || errString.includes('RESOURCE_EXHAUSTED')) {
        setImageError("Daily limit reached");
      } else {
        setImageError("Image unavailable");
      }
    } finally {
      setIsGeneratingImage(false);
    }
  };

  // Audio is now handled directly via SpeechSynthesis, no pre-loading needed

  // Top-level Effect for Study Mode logic
  useEffect(() => {
    if (activeTab === 'study' && notebook.length > 0) {
      const cardData = notebook[studyIndex];
      if (!cardData) return;

      setImageUrl(null);
      setImageError(null);
      setMainAudioBuffer(null);
      setIsFlipped(false);
      setStudyFlipped(false); // Reset study card flip state
    }
  }, [activeTab, studyIndex, notebook.length]);

  const handleSearch = async (e?: React.FormEvent, searchWord?: string) => {
    e?.preventDefault();
    const wordToSearch = searchWord || input.trim();
    if (!wordToSearch) return;

    // Update input state if a word was passed directly
    if (searchWord) {
      setInput(searchWord);
    }

    getAudioContext();
    setActiveTab('search');
    setStatus(AppStatus.LOADING_TEXT);
    setError(null);
    setCurrentData(null);
    setImageUrl(null);
    setImageError(null);
    setMainAudioBuffer(null);
    sentenceAudioCache.current.clear();
    setIsFlipped(false);

    try {
      // Start image generation in parallel for faster loading
      const [result] = await Promise.all([
        analyzeJapanese(wordToSearch),
        // Pre-warm image generation (don't wait for it)
        Promise.resolve()
      ]);
      
      setCurrentData(result);
      addToSearchHistory(result);
      
      setStatus(AppStatus.LOADING_MEDIA);
      
      // Trigger independent async loads - image will auto-load
      generateImage(result);

      setStatus(AppStatus.SUCCESS);
    } catch (err) {
      console.error('Search error:', err);
      if (err instanceof Error) {
        // Log the actual API key being used (first 10 chars for security)
        const apiKey = import.meta.env.VITE_GEMINI_API_KEY || 'NOT SET';
        console.log('API Key in use:', apiKey ? `${apiKey.substring(0, 10)}...` : 'NOT SET');
        console.log('Full error:', err.message);
        
        // Friendly error messages for common issues
        if (err.message.includes('503') || err.message.includes('overloaded') || err.message.includes('UNAVAILABLE')) {
          setError("Google's servers are busy. The system tried 3 times automatically. Please wait a moment and try again.");
        } else if (err.message.includes('429') || err.message.includes('quota') || err.message.includes('RESOURCE_EXHAUSTED')) {
          setError("API quota exceeded. Solutions: 1) Wait 24 hours for quota reset 2) Create a new API Key 3) Check browser console for the API Key in use 4) Check Google Cloud Console for quota usage. See DEBUG_API_KEY.md for details.");
        } else if (err.message.includes('API key not valid') || err.message.includes('403')) {
          setError("API Key 无效。请检查 Vercel 环境变量是否正确设置。查看浏览器控制台了解详情。");
        } else {
          setError(`Error: ${err.message}`);
        }
      } else {
        setError("Could not connect to Sensei. Please check your internet.");
      }
      setStatus(AppStatus.ERROR);
    }
  };

  const handleRegenerateImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentData) {
      generateImage(currentData, true); // Force regenerate with new image
    }
  };

  const playMainAudio = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!currentData) return;
    
    // Use browser's native SpeechSynthesis API - works offline, no CORS issues
    if ('speechSynthesis' in window) {
      // Stop any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(currentData.reading);
      utterance.lang = 'ja-JP'; // Japanese
      utterance.rate = 0.9; // Slightly slower for clarity
      utterance.pitch = 1.1; // Slightly higher pitch for natural sound
      
      setIsPlayingMain(true);
      
      utterance.onend = () => {
        setIsPlayingMain(false);
      };
      
      utterance.onerror = (e) => {
        console.error("Speech synthesis error", e);
        setIsPlayingMain(false);
      };
      
      window.speechSynthesis.speak(utterance);
    } else {
      console.warn("SpeechSynthesis not supported");
    }
  };

  const playEnglishAudio = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!currentData || !currentData.meaning_en) return;
    
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      
      // Try to select a more natural English voice
      // Priority: Cloud voices (localService === false) > Natural/Enhanced voices > Default en-US
      const voices = window.speechSynthesis.getVoices();
      const englishVoice = voices.find(voice => 
        voice.lang.startsWith('en') && voice.localService === false
      ) || voices.find(voice => 
        voice.lang.startsWith('en') && 
        (voice.name.includes('Natural') || voice.name.includes('Enhanced') || 
         voice.name.includes('Premium') || voice.name.includes('Neural'))
      ) || voices.find(voice => voice.lang.startsWith('en-US'));
      
      const utterance = new SpeechSynthesisUtterance(currentData.meaning_en);
      if (englishVoice) {
        utterance.voice = englishVoice;
      }
      utterance.lang = 'en-US';
      utterance.rate = 1.0; // More natural speaking rate
      utterance.pitch = 1.0; // Natural pitch
      utterance.volume = 1.0; // Full volume
      
      setIsPlayingEnglish(true);
      
      utterance.onend = () => {
        setIsPlayingEnglish(false);
      };
      
      utterance.onerror = (e) => {
        console.error("Speech synthesis error", e);
        setIsPlayingEnglish(false);
      };
      
      window.speechSynthesis.speak(utterance);
    }
  };

  const playChineseAudio = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!currentData || !currentData.meaning_zh) return;
    
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      
      // Try to select a more natural Chinese voice
      // Priority: Cloud voices (localService === false) > Natural/Enhanced voices > Default zh-CN
      const voices = window.speechSynthesis.getVoices();
      const chineseVoice = voices.find(voice => 
        (voice.lang.startsWith('zh') || voice.lang.startsWith('cmn')) && 
        voice.localService === false
      ) || voices.find(voice => 
        (voice.lang.startsWith('zh') || voice.lang.startsWith('cmn')) && 
        (voice.name.includes('Natural') || voice.name.includes('Enhanced') || 
         voice.name.includes('Premium') || voice.name.includes('Neural'))
      ) || voices.find(voice => voice.lang.startsWith('zh-CN') || voice.lang.startsWith('cmn'));
      
      const utterance = new SpeechSynthesisUtterance(currentData.meaning_zh);
      if (chineseVoice) {
        utterance.voice = chineseVoice;
      }
      utterance.lang = 'zh-CN';
      utterance.rate = 1.0; // More natural speaking rate
      utterance.pitch = 1.0; // Natural pitch
      utterance.volume = 1.0; // Full volume
      
      setIsPlayingChinese(true);
      
      utterance.onend = () => {
        setIsPlayingChinese(false);
      };
      
      utterance.onerror = (e) => {
        console.error("Speech synthesis error", e);
        setIsPlayingChinese(false);
      };
      
      window.speechSynthesis.speak(utterance);
    }
  };

  const playSentenceAudio = async (sentence: string, idx: number) => {
    if (playingSentenceIdx !== null || loadingSentenceAudioIdx !== null) return;
    if (!('speechSynthesis' in window)) {
      console.warn("SpeechSynthesis not supported");
      return;
    }

    // Stop any ongoing speech
    window.speechSynthesis.cancel();
    
    setPlayingSentenceIdx(idx);
    
    const utterance = new SpeechSynthesisUtterance(sentence);
    utterance.lang = 'ja-JP';
    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    
    utterance.onend = () => {
      setPlayingSentenceIdx(null);
    };
    
    utterance.onerror = (e) => {
      console.error("Speech synthesis error", e);
      setPlayingSentenceIdx(null);
    };
    
    window.speechSynthesis.speak(utterance);
  };

  const loadFromHistory = (item: WordData) => {
    setCurrentData(item);
    setInput(item.word);
    setActiveTab('search');
    setStatus(AppStatus.SUCCESS);
    setIsFlipped(false);
    setImageUrl(null); 
    setImageError(null);
    setMainAudioBuffer(null);
    sentenceAudioCache.current.clear();
    generateImage(item);
  };

  const goToHome = () => {
    setCurrentData(null);
    setInput('');
    setStatus(AppStatus.IDLE);
    setIsFlipped(false);
    setImageUrl(null);
    setImageError(null);
    setMainAudioBuffer(null);
    sentenceAudioCache.current.clear();
    setError(null);
  };

  const WordCard = ({ data, hideControls = false }: { data: WordData, hideControls?: boolean }) => {
    const handleFlip = () => {
      setIsFlipped(!isFlipped);
    };

    const handleCardClick = (e: React.MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Don't flip if clicking on buttons
      if (target.closest('button')) {
        return;
      }
      
      // Don't flip if clicking on text elements (allow text selection)
      if (target.tagName === 'H1' || target.tagName === 'H2' || 
          target.tagName === 'P' || target.tagName === 'SPAN' ||
          (target.closest('h1') && target.closest('h1') === target) ||
          (target.closest('h2') && target.closest('h2') === target) ||
          (target.closest('p') && target.closest('p') === target) ||
          (target.closest('span') && target.closest('span') === target)) {
        return;
      }
      
      // Flip for all other clicks (card background, empty space, images, etc.)
      handleFlip();
    };

    return (
        <div 
            className="w-full max-w-sm mx-auto aspect-[3/4] relative" 
            onClick={handleCardClick}
            style={{ 
              userSelect: isFlipped ? 'text' : 'none', 
              WebkitUserSelect: isFlipped ? 'text' : 'none',
              touchAction: isFlipped ? 'pan-y pinch-zoom' : 'manipulation'
            }}
        >
            {/* FRONT CARD */}
            <div 
              className={`absolute inset-0 bg-gradient-to-br from-white to-stone-50 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.12)] overflow-hidden flex flex-col border border-stone-200/50 card-background transition-all duration-500 ${
                isFlipped ? 'opacity-0 pointer-events-none scale-95' : 'opacity-100 scale-100'
              }`}
            >
               {/* Decorative gradient overlay */}
               <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/20 via-transparent to-pink-50/10 pointer-events-none z-0"></div>
               
               {/* 1. Image Section (Expanded to 60%) */}
               <div className="relative h-[60%] bg-gradient-to-br from-stone-50 to-stone-100 flex items-center justify-center p-8 overflow-hidden">
                 {/* Japanese Pattern Background for Empty State */}
                 <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#a8a29e 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                 
                 {imageUrl ? (
                   <img 
                     src={imageUrl} 
                     alt={data.word} 
                     className="w-full h-full object-contain drop-shadow-xl animate-fade-in relative z-10"
                     loading="eager"
                     decoding="async"
                     crossOrigin="anonymous"
                     onLoad={() => {
                       setIsGeneratingImage(false);
                       setImageError(null);
                     }}
                     onError={(e) => {
                       console.error("Image load error for URL:", imageUrl);
                       // Try to reload with cache-busting parameter
                       const retryUrl = imageUrl.includes('?') 
                         ? `${imageUrl}&retry=${Date.now()}`
                         : `${imageUrl}?retry=${Date.now()}`;
                       
                       // Give it one more try
                       const retryImg = new Image();
                       retryImg.onload = () => {
                         setImageUrl(retryUrl);
                         setIsGeneratingImage(false);
                         setImageError(null);
                       };
                       retryImg.onerror = () => {
                         // Final failure - show error but keep UI functional
                         setImageError("Image service temporarily unavailable");
                         setIsGeneratingImage(false);
                         // Don't clear imageUrl - let user see the card without image
                       };
                       retryImg.src = retryUrl;
                     }}
                   />
                 ) : (
                   <div className="flex flex-col items-center justify-center text-stone-300 relative z-10">
                     {isGeneratingImage ? (
                         <div className="flex flex-col items-center">
                            <div className="w-8 h-8 border-2 border-stone-300 border-t-stone-500 rounded-full animate-spin mb-2"/>
                            <p className="text-[10px] text-stone-400 font-medium">Loading image...</p>
                         </div>
                     ) : (
                        <div className="flex flex-col items-center text-center p-2">
                            <span className="text-4xl opacity-50 mb-2">🗻</span>
                            {imageError ? (
                                <div className="flex flex-col items-center">
                                    <p className="text-[10px] text-red-400 font-bold mb-1 leading-tight">{imageError}</p>
                                    {!hideControls && <button onClick={handleRegenerateImage} className="text-[10px] font-bold bg-white px-3 py-1 rounded-full shadow-sm text-stone-400 hover:text-stone-600 border border-stone-200">Retry</button>}
                                </div>
                            ) : null}
                        </div>
                     )}
                   </div>
                 )}
                 
                 {/* Badges */}
                 <div className="absolute top-5 left-5 flex flex-col gap-2.5 z-20">
                    <span className="bg-gradient-to-br from-stone-800 to-stone-900 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl tracking-wider shadow-lg shadow-stone-900/30 backdrop-blur-sm">
                        {data.jlpt_level || 'N5'}
                    </span>
                    <span className="bg-white/90 backdrop-blur-md text-stone-700 text-[10px] font-bold px-3 py-1.5 rounded-xl shadow-md border border-stone-200/60">
                        {getJapanesePOS(data.part_of_speech)}
                    </span>
                 </div>

                 {/* Refresh Button */}
                 {!hideControls && !imageError && (
                    <button 
                        onClick={handleRegenerateImage}
                        className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center bg-white/90 backdrop-blur-md rounded-full shadow-lg text-stone-500 hover:text-indigo-600 hover:bg-white hover:shadow-xl transition-all duration-300 z-20 border border-stone-200/60 hover:scale-110 active:scale-95"
                    >
                       {isGeneratingImage ? <div className="w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin"/> : <RefreshIcon />}
                    </button>
                 )}
               </div>

               {/* 2. Text Section (Reduced to 40%) */}
               <div 
                   className="h-[40%] flex flex-col items-center justify-center bg-white/50 backdrop-blur-sm relative z-10 px-6 pb-3 pt-3"
                   onClick={(e) => {
                       // Only stop propagation if clicking on text, allow clicking on empty space
                       const target = e.target as HTMLElement;
                       if (target.tagName === 'H1' || target.tagName === 'P' || target.tagName === 'SPAN' ||
                           target.closest('h1') || target.closest('p')) {
                           e.stopPropagation();
                       }
                   }}
                   style={{ userSelect: 'text', WebkitUserSelect: 'text', pointerEvents: 'auto' }}
               >
                   <div className="flex items-center gap-3 mb-1">
                       <h1 className="text-5xl font-bold text-stone-900 font-serif-jp tracking-tight drop-shadow-sm" style={{ userSelect: 'text' }}>{data.word}</h1>
                       <button 
                           onClick={playMainAudio}
                           className={`w-11 h-11 flex items-center justify-center rounded-full transition-all duration-300 active:scale-95 ${
                               isPlayingMain ? 'bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30' : 'bg-stone-100/80 backdrop-blur-sm text-stone-500 hover:bg-gradient-to-br hover:from-indigo-500 hover:to-purple-500 hover:text-white hover:shadow-lg hover:shadow-indigo-500/30'
                           }`}
                       >
                           <VolumeIcon size={6} />
                       </button>
                   </div>
                   
                   <div className="text-center">
                     <p className="text-lg text-stone-600 font-zen font-semibold mb-0.5" style={{ userSelect: 'text' }}>{data.reading}</p>
                     <p className="text-sm text-stone-400 font-serif italic" style={{ userSelect: 'text' }}>{data.romaji}</p>
                   </div>

                   <div className="absolute bottom-4 right-5 flex items-center gap-1.5 text-[10px] text-stone-400 font-bold uppercase tracking-wider pointer-events-none">
                       <span>Tap to Flip</span>
                       <span className="text-stone-300">⤵</span>
                   </div>
               </div>
            </div>

            {/* BACK CARD */}
            <div 
                className={`absolute inset-0 bg-gradient-to-br from-[#fffbf7] to-stone-50 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-stone-200/50 overflow-hidden flex flex-col card-background transition-all duration-500 ${
                    isFlipped ? 'opacity-100 scale-100' : 'opacity-0 pointer-events-none scale-95'
                }`}
            >
                {/* Decorative gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/20 via-transparent to-cyan-50/10 pointer-events-none z-0"></div>
                
                {/* Pattern decoration */}
                <div className="absolute top-5 left-0 right-0 h-px bg-gradient-to-r from-transparent via-stone-200/60 to-transparent" />
                <div className="absolute bottom-5 left-0 right-0 h-px bg-gradient-to-r from-transparent via-stone-200/60 to-transparent" />

                {/* Close button */}
                <button
                    className="absolute top-5 right-5 z-50 bg-white/90 backdrop-blur-md rounded-full p-2.5 shadow-lg border border-stone-200/60 hover:bg-white hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-110 active:scale-95"
                    onClick={(e) => {
                        e.stopPropagation();
                        handleFlip();
                    }}
                    title="Click to go back"
                    style={{ touchAction: 'manipulation' }}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-stone-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
                
                {/* Flip hint at bottom */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none z-10">
                    <div className="flex items-center gap-2 text-stone-400">
                        <div className="h-px w-6 bg-gradient-to-r from-transparent to-stone-300"></div>
                        <span className="text-xs font-medium tracking-wider">Tap to go back</span>
                        <span className="text-stone-300">⤴</span>
                        <div className="h-px w-6 bg-gradient-to-l from-transparent to-stone-300"></div>
                    </div>
                </div>

                {/* Content area */}
                <div 
                    className="flex-1 flex flex-col items-center justify-center text-center p-8 overflow-y-auto relative z-10"
                    style={{ 
                        userSelect: 'text', 
                        WebkitUserSelect: 'text',
                        MozUserSelect: 'text',
                        msUserSelect: 'text',
                        WebkitTouchCallout: 'default',
                        touchAction: 'pan-y pinch-zoom',
                        cursor: 'text'
                    }}
                    onClick={(e) => {
                        // Only stop propagation if clicking directly on text elements
                        const target = e.target as HTMLElement;
                        // Check if clicking on actual text nodes or their direct parents
                        if (target.tagName === 'H2' || target.tagName === 'P' || target.tagName === 'SPAN' ||
                            (target.closest('h2') && target.closest('h2') === target) ||
                            (target.closest('p') && target.closest('p') === target) ||
                            (target.closest('span') && target.closest('span') === target)) {
                            e.stopPropagation();
                        }
                        // Allow clicking on empty space to flip
                    }}
                >
                    <h2 className="text-4xl font-serif text-stone-900 mb-3 tracking-wide drop-shadow-sm">
                        {data.romaji}
                    </h2>
                    <div className="flex items-center justify-center gap-2 mb-8">
                        <p className="text-sm text-stone-500 font-zen font-semibold uppercase tracking-wider">
                            {data.word}
                        </p>
                        <div className="w-1 h-1 bg-stone-300 rounded-full"></div>
                        <p className="text-sm text-stone-500 font-zen font-semibold">
                            {data.reading}
                        </p>
                    </div>

                    <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-stone-200/50 w-full mb-6 shadow-lg shadow-stone-200/50">
                        <div className="flex items-start justify-between gap-3 mb-4">
                            <p className="text-xl font-serif-jp text-stone-800 leading-relaxed flex-1">
                                {data.meaning_en}
                            </p>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    playEnglishAudio();
                                }}
                                className={`flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300 active:scale-95 ${
                                    isPlayingEnglish 
                                        ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/30' 
                                        : 'bg-stone-100/80 backdrop-blur-sm text-stone-500 hover:bg-gradient-to-br hover:from-blue-500 hover:to-cyan-500 hover:text-white hover:shadow-lg hover:shadow-blue-500/30'
                                }`}
                                title="Play English"
                            >
                                <VolumeIcon size={6} />
                            </button>
                        </div>
                        {data.meaning_zh && (
                            <>
                                <div className="w-16 h-px bg-gradient-to-r from-transparent via-stone-200 to-transparent mx-auto my-4"></div>
                                <div className="flex items-start justify-between gap-3">
                                    <p className="text-base font-zen text-stone-600 flex-1">
                                        {data.meaning_zh}
                                    </p>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            playChineseAudio();
                                        }}
                                        className={`flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300 active:scale-95 ${
                                            isPlayingChinese 
                                                ? 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30' 
                                                : 'bg-stone-100/80 backdrop-blur-sm text-stone-500 hover:bg-gradient-to-br hover:from-emerald-500 hover:to-teal-500 hover:text-white hover:shadow-lg hover:shadow-emerald-500/30'
                                        }`}
                                        title="Play Chinese"
                                    >
                                        <VolumeIcon size={6} />
                                    </button>
                                </div>
                            </>
                        )}
                    </div>

                    {data.alternative_readings && data.alternative_readings.length > 0 && (
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-[9px] text-stone-300 uppercase font-bold tracking-wider">Also read as</span>
                            <div className="flex flex-wrap gap-2 justify-center">
                                {data.alternative_readings.map((r, i) => (
                                    <span key={i} className="text-[10px] px-2 py-1 bg-stone-100 text-stone-500 rounded font-medium tracking-wide">
                                        {r}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
  }

  const renderSearchInput = () => (
    <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl px-4 pt-safe pb-3 border-b border-stone-200/50 shadow-sm">
      <div className="flex items-center gap-3 mt-2 max-w-lg mx-auto">
        {/* Back button - only show when there's a search result */}
        {currentData && (
          <button
            onClick={goToHome}
            className="p-2.5 bg-white/90 backdrop-blur-sm text-stone-600 rounded-xl hover:bg-white transition-all duration-300 active:scale-95 shadow-md border border-stone-200/60 hover:shadow-lg flex-shrink-0"
            title="Back to home"
          >
            <ArrowLeftIcon />
          </button>
        )}
        
        <form onSubmit={handleSearch} className="relative flex-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            enterKeyHint="search"
            placeholder="Type a word (English, Japanese...)"
            className="w-full bg-white/90 backdrop-blur-sm pl-5 pr-14 py-4 rounded-2xl shadow-md border border-stone-200/60 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none text-stone-800 text-base transition-all duration-300 placeholder:text-stone-400 font-zen"
          />
          <button 
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 active:scale-95 shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40"
            disabled={status === AppStatus.LOADING_TEXT}
          >
            {status === AppStatus.LOADING_TEXT ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <SearchIcon />
            )}
          </button>
        </form>
      </div>
    </div>
  );

  const renderHomeView = () => {
    const hour = new Date().getHours();
    let greeting = "こんにちは";
    if (hour < 12) greeting = "おはよう";
    else if (hour > 18) greeting = "こんばんは";

    return (
        <div className="px-6 py-12 animate-fade-in flex flex-col items-center max-w-md mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold font-serif-jp text-stone-900 mb-3 tracking-tight drop-shadow-sm">{greeting}</h1>
              <p className="text-stone-500 font-zen text-base">What shall we learn today?</p>
            </div>

            {/* Recent History Pills */}
            {searchHistory.length > 0 && (
                <div className="w-full mb-10">
                    <div className="flex items-center justify-between mb-4 px-1">
                        <span className="text-[11px] font-bold text-stone-500 uppercase tracking-widest">Jump Back In</span>
                        <button 
                          onClick={() => setActiveTab('history')} 
                          className="text-[11px] text-indigo-600 font-bold hover:text-indigo-700 uppercase tracking-wider transition-colors"
                        >
                          All History
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                        {searchHistory.slice(0, 4).map(item => (
                            <button 
                                key={item.id} 
                                onClick={() => loadFromHistory(item)}
                                className="px-5 py-2.5 bg-white/90 backdrop-blur-sm border border-stone-200/60 rounded-full text-sm font-zen text-stone-700 shadow-md hover:shadow-lg active:scale-95 transition-all duration-300 hover:border-indigo-300 hover:bg-indigo-50/50"
                            >
                                {item.word}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <div className="w-full">
                <span className="text-[11px] font-bold text-stone-500 uppercase tracking-widest px-1 mb-5 block">Popular Topics</span>
                <div className="grid grid-cols-2 gap-3.5">
                    {suggestions.map((s) => (
                        <button 
                            key={`${s.label}-${s.word}`}
                            onClick={() => handleSearch(undefined, s.word)}
                            className="px-5 py-5 bg-white/90 backdrop-blur-sm border border-stone-200/60 rounded-2xl text-left hover:border-indigo-300 hover:shadow-lg hover:bg-gradient-to-br hover:from-indigo-50/50 hover:to-purple-50/30 transition-all duration-300 active:scale-[0.98] group"
                        >
                            <span className="block text-[10px] text-stone-500 mb-2 uppercase tracking-wider group-hover:text-indigo-600 transition-colors font-bold">{s.label}</span>
                            <span className="block font-serif-jp text-stone-800 font-bold text-xl group-hover:text-stone-900">{s.word}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
  }

  const renderLoadingView = () => (
    <div className="flex flex-col items-center justify-center h-[60vh] text-stone-300 animate-fade-in">
        <div className="w-10 h-10 border-2 border-stone-200 border-t-stone-600 rounded-full animate-spin mb-6"></div>
        <div className="flex flex-col items-center gap-2">
          <p className="font-zen font-medium text-sm tracking-wide text-stone-400">Asking Sensei...</p>
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
    </div>
  );

  const renderDetailView = () => {
    if (!currentData) return null;

    const saved = isInNotebook(currentData.id);

    return (
      <div className="px-4 py-8 pb-32 animate-fade-in space-y-12 max-w-md mx-auto">
        {/* Action Buttons */}
        <div className="flex justify-center gap-3">
          <button
            onClick={() => saveToNotebook(currentData)}
            disabled={isSaving}
            className={`px-6 py-3 rounded-full font-zen font-bold text-sm transition-all active:scale-95 flex items-center gap-2 ${
              saved 
                ? 'bg-emerald-50 text-emerald-600 border border-emerald-200 hover:bg-emerald-100' 
                : 'bg-stone-800 text-white hover:bg-stone-700 shadow-md'
            }`}
          >
            {isSaving ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Saving...</span>
              </>
            ) : saved ? (
              <>
                <BookmarkIcon filled={true} />
                <span>Remove from Notebook</span>
              </>
            ) : (
              <>
                <BookmarkIcon filled={false} />
                <span>Save to Notebook</span>
              </>
            )}
          </button>
          <button
            onClick={() => shareWord(currentData)}
            className="px-6 py-3 rounded-full font-zen font-bold text-sm transition-all active:scale-95 flex items-center gap-2 bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 shadow-md"
            title="Share word"
          >
            <ShareIcon />
            <span>Share</span>
          </button>
        </div>

        <WordCard data={currentData} />

        {/* Horizontal Scroll for Related Words */}
        {currentData.related_vocabulary && currentData.related_vocabulary.length > 0 && (
          <div>
            <h3 className="text-stone-400 text-[10px] font-bold uppercase tracking-widest mb-4 pl-2">Related Vocabulary</h3>
            <div className="flex overflow-x-auto pb-4 gap-3 scrollbar-hide -mx-4 px-4 snap-x">
               {currentData.related_vocabulary.map((word, idx) => (
                 <div 
                    key={idx} 
                    className="snap-start flex-shrink-0 w-40 bg-white p-4 rounded-xl border border-stone-100 active:bg-stone-50 cursor-pointer shadow-sm hover:shadow-md transition-all flex flex-col justify-between" 
                    onClick={() => { setInput(word.word); handleSearch({ preventDefault: () => {} } as any); }}
                 >
                    <div>
                        <p className="font-bold text-stone-700 font-serif-jp text-lg mb-1">{word.word}</p>
                        <p className="text-xs text-stone-400 font-zen">{word.meaning}</p>
                    </div>
                    <div className="mt-3 pt-3 border-t border-stone-50 flex justify-between items-end">
                         <span className="text-[10px] text-stone-500 font-medium bg-stone-100 px-2 py-1 rounded">{word.type}</span>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        )}

        {/* Sentences List */}
        <div>
          <h3 className="text-stone-400 text-[10px] font-bold uppercase tracking-widest mb-4 pl-2">Examples</h3>
          <div className="space-y-4">
          {currentData.sentences.map((sentence, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-stone-100 shadow-sm">
              <div className="flex justify-between items-start mb-3">
                  <span className={`text-[9px] uppercase tracking-wide font-bold px-2 py-0.5 rounded ${
                      sentence.type === 'casual' ? 'bg-emerald-50 text-emerald-600' : 'bg-stone-100 text-stone-500'
                  }`}>
                      {sentence.type || 'Formal'}
                  </span>
                  <button 
                    onClick={() => playSentenceAudio(sentence.japanese, idx)}
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:scale-110 transition-all duration-300 active:scale-95"
                    title="Play Japanese"
                  >
                    {loadingSentenceAudioIdx === idx ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <VolumeIcon size={6} />
                    )}
                  </button>
              </div>
              <div className="mb-3">
                <p className="text-lg font-bold text-stone-800 font-serif-jp mb-1.5 leading-snug">{sentence.japanese}</p>
                {sentence.romaji && (
                  <p className="text-xs text-stone-400 font-serif italic leading-relaxed">{sentence.romaji}</p>
                )}
              </div>
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <p className="text-sm text-stone-500 leading-relaxed font-zen">{sentence.english}</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if ('speechSynthesis' in window && sentence.english) {
                        window.speechSynthesis.cancel();
                        const voices = window.speechSynthesis.getVoices();
                        const englishVoice = voices.find(voice => 
                          voice.lang.startsWith('en') && voice.localService === false
                        ) || voices.find(voice => 
                          voice.lang.startsWith('en') && 
                          (voice.name.includes('Natural') || voice.name.includes('Enhanced') || 
                           voice.name.includes('Premium') || voice.name.includes('Neural'))
                        ) || voices.find(voice => voice.lang.startsWith('en-US'));
                        const utterance = new SpeechSynthesisUtterance(sentence.english);
                        if (englishVoice) utterance.voice = englishVoice;
                        utterance.lang = 'en-US';
                        utterance.rate = 1.0;
                        utterance.pitch = 1.0;
                        utterance.volume = 1.0;
                        window.speechSynthesis.speak(utterance);
                      }
                    }}
                    className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:scale-110 transition-all duration-300 active:scale-95"
                    title="Play English"
                  >
                    <VolumeIcon size={5} />
                  </button>
                </div>
                {sentence.chinese && (
                  <div className="pt-2 border-t border-stone-100">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <p className="text-sm text-stone-600 leading-relaxed font-zen mb-1">{sentence.chinese}</p>
                        {sentence.pinyin && (
                          <p className="text-xs text-stone-400 font-serif italic leading-relaxed">{sentence.pinyin}</p>
                        )}
                      </div>
                      <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if ('speechSynthesis' in window && sentence.chinese) {
                          window.speechSynthesis.cancel();
                          const voices = window.speechSynthesis.getVoices();
                          const chineseVoice = voices.find(voice => 
                            (voice.lang.startsWith('zh') || voice.lang.startsWith('cmn')) && 
                            voice.localService === false
                          ) || voices.find(voice => 
                            (voice.lang.startsWith('zh') || voice.lang.startsWith('cmn')) && 
                            (voice.name.includes('Natural') || voice.name.includes('Enhanced') || 
                             voice.name.includes('Premium') || voice.name.includes('Neural'))
                          ) || voices.find(voice => voice.lang.startsWith('zh-CN') || voice.lang.startsWith('cmn'));
                          const utterance = new SpeechSynthesisUtterance(sentence.chinese);
                          if (chineseVoice) utterance.voice = chineseVoice;
                          utterance.lang = 'zh-CN';
                          utterance.rate = 1.0;
                          utterance.pitch = 1.0;
                          utterance.volume = 1.0;
                          window.speechSynthesis.speak(utterance);
                        }
                      }}
                      className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:scale-110 transition-all duration-300 active:scale-95"
                      title="Play Chinese"
                    >
                      <VolumeIcon size={5} />
                    </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          </div>
        </div>

        {/* Footnote */}
        <div className="pt-6 text-center opacity-70">
            <div className="w-8 h-1 bg-stone-200 mx-auto mb-4 rounded-full" />
            <p className="text-xs text-stone-500 font-serif italic leading-relaxed max-w-xs mx-auto">"{currentData.breakdown}"</p>
        </div>
      </div>
    );
  };

  const renderHistoryView = () => (
    <div className="px-4 pt-safe py-6 pb-24 animate-fade-in min-h-screen max-w-md mx-auto">
       <h2 className="text-3xl font-bold font-serif-jp text-stone-800 mb-2 mt-4">Search History</h2>
       <p className="text-stone-400 text-sm mb-8 font-zen">{searchHistory.length} searches</p>
       
       {searchHistory.length === 0 ? (
         <div className="flex flex-col items-center justify-center py-20 opacity-40 text-center">
           <SearchIcon />
           <p className="mt-4 text-sm font-medium text-stone-400">No search history yet.</p>
         </div>
       ) : (
         <div className="grid gap-3">
           {searchHistory.map((item) => (
             <div 
               key={item.id} 
               onClick={() => loadFromHistory(item)}
               className="bg-white p-4 rounded-2xl border border-stone-100 flex items-center gap-4 active:scale-[0.98] transition-transform cursor-pointer shadow-sm"
             >
               <div className="w-12 h-12 rounded-full bg-stone-50 text-stone-400 flex items-center justify-center font-bold text-lg font-serif-jp border border-stone-100">
                  {item.word.charAt(0)}
               </div>
               <div className="flex-1 min-w-0">
                 <h3 className="text-base font-bold text-stone-800 font-serif-jp">{item.word}</h3>
                 <p className="text-xs text-stone-400 truncate font-zen">{item.meaning_en}</p>
               </div>
             </div>
           ))}
         </div>
       )}
    </div>
  );

  const renderNotebookView = () => (
    <div className="px-4 pt-safe py-6 pb-24 animate-fade-in min-h-screen max-w-md mx-auto">
       <h2 className="text-3xl font-bold font-serif-jp text-stone-800 mb-2 mt-4">Notebook</h2>
       <p className="text-stone-400 text-sm mb-8 font-zen">{notebook.length} words saved</p>
       
       {notebook.length === 0 ? (
         <div className="flex flex-col items-center justify-center py-20 opacity-40 text-center">
           <BookIcon />
           <p className="mt-4 text-sm font-medium text-stone-400">Your notebook is empty. Save words from search results!</p>
         </div>
       ) : (
         <div className="grid gap-3">
           {notebook.map((item) => (
             <div 
               key={item.id} 
               onClick={() => loadFromHistory(item)}
               className="bg-white p-4 rounded-2xl border border-stone-100 flex items-center gap-4 active:scale-[0.98] transition-transform cursor-pointer shadow-sm"
             >
               <div className="w-12 h-12 rounded-full bg-stone-50 text-stone-400 flex items-center justify-center font-bold text-lg font-serif-jp border border-stone-100">
                  {item.word.charAt(0)}
               </div>
               <div className="flex-1 min-w-0">
                 <h3 className="text-base font-bold text-stone-800 font-serif-jp">{item.word}</h3>
                 <p className="text-xs text-stone-400 truncate font-zen">{item.meaning_en}</p>
               </div>
               <button 
                 onClick={(e) => removeFromNotebook(e, item.id)}
                 className="text-stone-200 hover:text-red-400 transition-colors p-3"
               >
                 <DeleteIcon />
               </button>
             </div>
           ))}
         </div>
       )}
    </div>
  );

  const StudyCard = ({ data }: { data: WordData }) => {
    const handleCardClick = () => {
      setStudyFlipped(!studyFlipped);
    };

    const playAudio = (e?: React.MouseEvent) => {
      e?.stopPropagation();
      
      // Use browser's native SpeechSynthesis API
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(data.reading || data.word);
        utterance.lang = 'ja-JP';
        utterance.rate = 0.9;
        utterance.pitch = 1.1;
        
        window.speechSynthesis.speak(utterance);
      }
    };

    const playJapaneseAudio = (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(data.reading || data.word);
        utterance.lang = 'ja-JP';
        utterance.rate = 0.9;
        utterance.pitch = 1.1;
        window.speechSynthesis.speak(utterance);
      }
    };

    const playChineseAudio = (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if ('speechSynthesis' in window && data.meaning_zh) {
        window.speechSynthesis.cancel();
        
        // Try to select a more natural Chinese voice
        // Priority: Cloud voices (localService === false) > Natural/Enhanced voices > Default zh-CN
        const voices = window.speechSynthesis.getVoices();
        const chineseVoice = voices.find(voice => 
          (voice.lang.startsWith('zh') || voice.lang.startsWith('cmn')) && 
          voice.localService === false
        ) || voices.find(voice => 
          (voice.lang.startsWith('zh') || voice.lang.startsWith('cmn')) && 
          (voice.name.includes('Natural') || voice.name.includes('Enhanced') || 
           voice.name.includes('Premium') || voice.name.includes('Neural'))
        ) || voices.find(voice => voice.lang.startsWith('zh-CN') || voice.lang.startsWith('cmn'));
        
        const utterance = new SpeechSynthesisUtterance(data.meaning_zh);
        if (chineseVoice) {
          utterance.voice = chineseVoice;
        }
        utterance.lang = 'zh-CN';
        utterance.rate = 1.0; // More natural speaking rate
        utterance.pitch = 1.0; // Natural pitch
        utterance.volume = 1.0; // Full volume
        window.speechSynthesis.speak(utterance);
      }
    };

    const playEnglishAudio = (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if ('speechSynthesis' in window && data.meaning_en) {
        window.speechSynthesis.cancel();
        
        // Try to select a more natural English voice
        // Priority: Cloud voices (localService === false) > Natural/Enhanced voices > Default en-US
        const voices = window.speechSynthesis.getVoices();
        const englishVoice = voices.find(voice => 
          voice.lang.startsWith('en') && voice.localService === false
        ) || voices.find(voice => 
          voice.lang.startsWith('en') && 
          (voice.name.includes('Natural') || voice.name.includes('Enhanced') || 
           voice.name.includes('Premium') || voice.name.includes('Neural'))
        ) || voices.find(voice => voice.lang.startsWith('en-US'));
        
        const utterance = new SpeechSynthesisUtterance(data.meaning_en);
        if (englishVoice) {
          utterance.voice = englishVoice;
        }
        utterance.lang = 'en-US';
        utterance.rate = 1.0; // More natural speaking rate
        utterance.pitch = 1.0; // Natural pitch
        utterance.volume = 1.0; // Full volume
        window.speechSynthesis.speak(utterance);
      }
    };

    return (
      <div 
        className="w-full max-w-[280px] mx-auto aspect-[3/4] relative cursor-pointer group"
        onClick={handleCardClick}
      >
        {/* FRONT CARD - Show only the word */}
        <div 
          className={`absolute inset-0 bg-gradient-to-br from-white to-stone-50 rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.12)] overflow-hidden flex flex-col border border-stone-200/50 transition-all duration-500 ${
            studyFlipped ? 'opacity-0 pointer-events-none scale-95' : 'opacity-100 scale-100'
          }`}
        >
          {/* Decorative gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 via-transparent to-pink-50/20 pointer-events-none"></div>
          
          <div className="flex-1 flex flex-col items-center justify-center p-6 relative z-10">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-indigo-100/50 backdrop-blur-sm rounded-full mb-6 border border-indigo-200/30">
              <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse"></span>
              <p className="text-[9px] text-indigo-700 font-bold tracking-[0.15em] uppercase font-zen">Read this word</p>
            </div>
            
            <h1 className="text-5xl font-bold text-stone-900 font-serif-jp tracking-tight mb-6 text-center leading-none drop-shadow-sm">
              {data.word}
            </h1>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                playAudio();
              }}
              className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:scale-110 transition-all duration-300 active:scale-95"
            >
              <VolumeIcon size={8} />
            </button>
            
            <div className="mt-6 flex items-center gap-2 text-stone-400">
              <div className="h-px w-6 bg-gradient-to-r from-transparent to-stone-300"></div>
              <p className="text-[10px] font-zen font-medium tracking-wider">
                Tap to reveal
              </p>
              <div className="h-px w-6 bg-gradient-to-l from-transparent to-stone-300"></div>
            </div>
          </div>
        </div>

        {/* BACK CARD - Show the answer */}
        <div 
          className={`absolute inset-0 bg-gradient-to-br from-[#fffbf7] to-stone-50 rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.12)] overflow-hidden flex flex-col border border-stone-200/50 transition-all duration-500 ${
            studyFlipped ? 'opacity-100 scale-100' : 'opacity-0 pointer-events-none scale-95'
          }`}
        >
          {/* Decorative gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/30 via-transparent to-cyan-50/20 pointer-events-none"></div>
          
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 overflow-y-auto relative z-10">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-100/50 backdrop-blur-sm rounded-full mb-4 border border-emerald-200/30">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
              <p className="text-[9px] text-emerald-700 font-bold tracking-[0.15em] uppercase font-zen">Answer</p>
            </div>
            
            <h1 className="text-4xl font-bold text-stone-900 font-serif-jp tracking-tight mb-2 leading-none">
              {data.word}
            </h1>
            
            <div className="flex items-center justify-center gap-2 mb-3">
              <p className="text-lg text-stone-600 font-zen font-semibold">
                {data.reading}
              </p>
              <div className="w-1 h-1 bg-stone-300 rounded-full"></div>
              <p className="text-sm text-stone-400 font-serif italic">
                {data.romaji}
              </p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  playJapaneseAudio();
                }}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:scale-110 transition-all duration-300 active:scale-95 ml-1"
                title="Japanese"
              >
                <VolumeIcon size={6} />
              </button>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-stone-200/50 w-full mb-4 shadow-lg shadow-stone-200/50">
              <div className="flex items-start justify-between gap-3 mb-3">
                <p className="text-lg font-serif-jp text-stone-800 leading-relaxed flex-1">
                  {data.meaning_en}
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    playEnglishAudio();
                  }}
                  className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:scale-110 transition-all duration-300 active:scale-95"
                  title="English"
                >
                  <VolumeIcon size={6} />
                </button>
              </div>
              {data.meaning_zh && (
                <>
                  <div className="w-12 h-px bg-gradient-to-r from-transparent via-stone-200 to-transparent mx-auto my-3"></div>
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-zen text-stone-600 flex-1">
                      {data.meaning_zh}
                    </p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        playChineseAudio();
                      }}
                      className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:scale-110 transition-all duration-300 active:scale-95"
                      title="Chinese"
                    >
                      <VolumeIcon size={6} />
                    </button>
                  </div>
                </>
              )}
            </div>
            
            <div className="flex items-center gap-2 text-stone-400">
              <div className="h-px w-6 bg-gradient-to-r from-transparent to-stone-300"></div>
              <p className="text-[10px] font-zen font-medium tracking-wider">
                Tap to see word again
              </p>
              <div className="h-px w-6 bg-gradient-to-l from-transparent to-stone-300"></div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderStudyView = () => {
    if (notebook.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[80vh] px-6 text-center animate-fade-in">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center mb-6 shadow-lg">
                    <StudyIcon />
                </div>
                <p className="text-stone-500 font-medium font-zen text-lg mb-2">No words saved yet</p>
                <p className="text-stone-400 font-zen text-sm">Save words to your notebook to start studying.</p>
            </div>
        );
    }

    const cardData = notebook[studyIndex];
    if (!cardData) return null;

    const nextCard = () => {
      setStudyIndex((prev) => (prev + 1) % notebook.length);
      setStudyFlipped(false); // Reset flip state when changing cards
    };
    
    const prevCard = () => {
      setStudyIndex((prev) => (prev - 1 + notebook.length) % notebook.length);
      setStudyFlipped(false); // Reset flip state when changing cards
    };

    return (
        <div className="px-4 pt-safe py-4 pb-24 animate-fade-in flex flex-col min-h-screen max-w-md mx-auto">
            <div className="mb-4 mt-2">
                <h2 className="text-2xl font-bold font-serif-jp text-stone-900 mb-1.5">Study Mode</h2>
                <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
            </div>
            
            <div className="flex-1 flex flex-col items-center justify-center w-full space-y-6">
               <div className="w-full">
                  <StudyCard data={cardData} />
               </div>

               <div className="flex items-center justify-between w-full px-4">
                  <button 
                    onClick={prevCard} 
                    className="p-3 bg-white/90 backdrop-blur-md text-stone-500 rounded-full shadow-lg border border-stone-200/60 hover:text-stone-800 hover:bg-white hover:shadow-xl active:scale-90 transition-all duration-300 hover:scale-110"
                  >
                     <ArrowLeftIcon />
                  </button>
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-stone-600 font-zen text-xs font-bold tracking-widest">
                       {studyIndex + 1} / {notebook.length}
                    </span>
                    <div className="w-14 h-1 bg-stone-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-300"
                        style={{ width: `${((studyIndex + 1) / notebook.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <button 
                    onClick={nextCard} 
                    className="p-3 bg-white/90 backdrop-blur-md text-stone-500 rounded-full shadow-lg border border-stone-200/60 hover:text-stone-800 hover:bg-white hover:shadow-xl active:scale-90 transition-all duration-300 hover:scale-110"
                  >
                     <ArrowRightIcon />
                  </button>
               </div>
            </div>
        </div>
    );
  };

  // Beautiful Japanese-style Logo Component
  const JapaneseLogo = () => (
    <div className="relative inline-flex items-center justify-center w-24 h-24 mb-6">
      {/* Outer circle with gradient - cherry blossom colors */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-300 via-rose-200 to-indigo-300 shadow-xl animate-pulse-slow"></div>
      
      {/* Middle circle - soft white */}
      <div className="absolute inset-1.5 rounded-full bg-gradient-to-br from-white via-pink-50/50 to-indigo-50/50 shadow-inner border border-pink-100/50"></div>
      
      {/* Inner content */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full">
        {/* Cherry blossom - 5 petals */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Petal 1 - Top */}
          <ellipse cx="40" cy="18" rx="9" ry="14" fill="#f8a5c2" opacity="0.7" transform="rotate(0 40 40)"/>
          {/* Petal 2 - Right */}
          <ellipse cx="62" cy="40" rx="9" ry="14" fill="#f8a5c2" opacity="0.7" transform="rotate(72 40 40)"/>
          {/* Petal 3 - Bottom */}
          <ellipse cx="40" cy="62" rx="9" ry="14" fill="#f8a5c2" opacity="0.7" transform="rotate(144 40 40)"/>
          {/* Petal 4 - Left */}
          <ellipse cx="18" cy="40" rx="9" ry="14" fill="#f8a5c2" opacity="0.7" transform="rotate(216 40 40)"/>
          {/* Petal 5 - Top-right */}
          <ellipse cx="55" cy="22" rx="9" ry="14" fill="#f8a5c2" opacity="0.7" transform="rotate(288 40 40)"/>
          {/* Center circle - golden yellow (sun) */}
          <circle cx="40" cy="40" r="7" fill="#ffd93d" opacity="0.9"/>
          <circle cx="40" cy="40" r="4" fill="#ff6b9d"/>
        </svg>
        
        {/* Japanese character 日 (日 = sun/day, represents Japan) */}
        <div className="relative z-20 flex items-center justify-center">
          <span className="text-3xl font-serif-jp text-indigo-800 font-bold drop-shadow-sm" style={{ 
            textShadow: '0 2px 4px rgba(99, 102, 241, 0.2)',
            filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.1))'
          }}>日</span>
        </div>
      </div>
      
      {/* Decorative floating dots */}
      <div className="absolute -top-2 -right-2 w-2.5 h-2.5 bg-pink-400 rounded-full animate-ping opacity-75"></div>
      <div className="absolute -bottom-2 -left-2 w-2.5 h-2.5 bg-indigo-400 rounded-full animate-ping opacity-75" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute top-0 left-0 w-1.5 h-1.5 bg-rose-300 rounded-full animate-ping opacity-60" style={{ animationDelay: '1s' }}></div>
    </div>
  );

  const renderLoginView = () => (
    <div className="min-h-screen bg-gradient-to-br from-[#fdfbf7] via-indigo-50/20 to-pink-50/20 flex items-center justify-center px-4 sm:px-6 py-8 pt-safe pb-safe">
      <div className="w-full max-w-md">
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 border border-stone-200/50">
          <div className="text-center mb-6 sm:mb-8">
            <JapaneseLogo />
            <h1 className="text-2xl sm:text-3xl font-bold font-serif-jp text-stone-900 mb-2 tracking-tight">
              <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
                Nihongo Sensei
              </span>
            </h1>
            <p className="text-stone-500 text-xs sm:text-sm font-zen">Enter your username to continue</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4 sm:space-y-5">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              className="w-full bg-stone-50/80 backdrop-blur-sm px-5 py-3.5 sm:py-4 rounded-2xl border border-stone-200/60 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none text-stone-800 text-base transition-all duration-300 placeholder:text-stone-400 font-zen touch-manipulation"
              autoFocus
              autoComplete="username"
              inputMode="text"
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3.5 sm:py-4 rounded-2xl font-zen font-bold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 active:scale-95 shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 touch-manipulation text-base sm:text-lg"
            >
              Continue
            </button>
          </form>
          
          <div className="mt-5 sm:mt-6 flex items-center justify-center gap-2 text-[10px] sm:text-xs text-stone-400 px-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span className="text-center">Your data will be synced across all devices</span>
          </div>
        </div>
      </div>
    </div>
  );

  if (showLogin || !userId) {
    return renderLoginView();
  }

  return (
    <div className="min-h-screen bg-[#fdfbf7]">
      {/* User info bar */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl px-4 py-3 border-b border-stone-200/50 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white text-xs font-bold shadow-md">
            {username.charAt(0).toUpperCase()}
          </div>
          <span className="text-sm font-zen text-stone-700 font-medium">{username}</span>
        </div>
        <button
          onClick={handleLogout}
          className="text-xs text-stone-500 hover:text-stone-700 font-zen px-3 py-1.5 rounded-lg hover:bg-stone-100 transition-colors"
        >
          Logout
        </button>
      </div>
      
      <div className="pb-20">
        {activeTab === 'search' && (
            <>
                {renderSearchInput()}
                {status === AppStatus.ERROR && (
                   <div className="px-4 py-4 text-center text-xs text-red-400 bg-red-50 mx-4 mt-4 rounded-xl border border-red-100">
                     {error}
                   </div>
                )}
                
                {currentData ? renderDetailView() : 
                 (status === AppStatus.LOADING_TEXT || status === AppStatus.LOADING_MEDIA) ? renderLoadingView() : renderHomeView()
                }
            </>
        )}
        {activeTab === 'history' && renderHistoryView()}
        {activeTab === 'notebook' && renderNotebookView()}
        {activeTab === 'study' && renderStudyView()}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-stone-200/50 px-4 py-3 pb-safe flex justify-around items-center z-50 shadow-[0_-8px_30px_rgba(0,0,0,0.08)]">
        <button 
          onClick={() => setActiveTab('search')} 
          className={`p-2.5 flex flex-col items-center space-y-1 transition-all duration-300 rounded-xl ${
            activeTab === 'search' 
              ? 'text-indigo-600 bg-indigo-50 scale-110' 
              : 'text-stone-400 hover:text-stone-600 hover:bg-stone-50'
          }`}
        >
          <SearchIcon />
          <span className="text-[10px] font-bold">Search</span>
        </button>
        <button 
          onClick={() => setActiveTab('history')} 
          className={`p-2.5 flex flex-col items-center space-y-1 transition-all duration-300 rounded-xl ${
            activeTab === 'history' 
              ? 'text-indigo-600 bg-indigo-50 scale-110' 
              : 'text-stone-400 hover:text-stone-600 hover:bg-stone-50'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-[10px] font-bold">History</span>
        </button>
        <button 
          onClick={() => setActiveTab('notebook')} 
          className={`p-2.5 flex flex-col items-center space-y-1 transition-all duration-300 rounded-xl ${
            activeTab === 'notebook' 
              ? 'text-indigo-600 bg-indigo-50 scale-110' 
              : 'text-stone-400 hover:text-stone-600 hover:bg-stone-50'
          }`}
        >
          <BookIcon />
          <span className="text-[10px] font-bold">Notebook</span>
        </button>
        <button 
          onClick={() => setActiveTab('study')} 
          className={`p-2.5 flex flex-col items-center space-y-1 transition-all duration-300 rounded-xl ${
            activeTab === 'study' 
              ? 'text-indigo-600 bg-indigo-50 scale-110' 
              : 'text-stone-400 hover:text-stone-600 hover:bg-stone-50'
          }`}
        >
          <StudyIcon />
          <span className="text-[10px] font-bold">Study</span>
        </button>
      </div>
    </div>
  );
};