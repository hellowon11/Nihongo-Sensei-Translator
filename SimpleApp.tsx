import React, { useState } from 'react';

// Use environment variable instead of hardcoded key
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";

export const App = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTranslate = async () => {
    if (!input) return;
    setLoading(true);
    setError('');
    setResult('');

    try {
      const prompt = `Translate "${input}" to Japanese. Format: Word (Reading) - Meaning.`;
      
      // Using a model name that explicitly exists in your list
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`API Error: ${response.status} - ${errText}`);
      }

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      setResult(text || 'No result');
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '50px', fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Simple Translator Test</h1>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Enter word (e.g. Apple)"
          style={{ flex: 1, padding: '10px', fontSize: '16px' }}
        />
        <button 
          onClick={handleTranslate}
          disabled={loading}
          style={{ padding: '10px 20px', cursor: 'pointer' }}
        >
          {loading ? 'Translating...' : 'Go'}
        </button>
      </div>

      {error && (
        <div style={{ color: 'red', background: '#ffecec', padding: '15px', borderRadius: '8px' }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {result && (
        <div style={{ background: '#f0f9ff', padding: '20px', borderRadius: '8px', border: '1px solid #bae6fd' }}>
          <h3 style={{ marginTop: 0 }}>Result:</h3>
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: '18px' }}>{result}</pre>
        </div>
      )}
    </div>
  );
};

