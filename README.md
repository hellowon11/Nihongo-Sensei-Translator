<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Nihongo Sensei - AI Japanese Learning App

An intelligent Japanese language learning application powered by Google Gemini AI, featuring vocabulary analysis, mnemonic images, audio pronunciation, and interactive flashcards.

## Features

- 🔍 **Smart Translation**: Translate English/Chinese to Japanese or analyze Japanese words
- 🎨 **AI-Generated Images**: Visual mnemonics to help remember vocabulary
- 🔊 **Multi-language Audio**: Japanese, English, and Chinese pronunciation
- 📚 **Notebook**: Save and organize your vocabulary
- 📖 **Study Mode**: Interactive flashcards for learning
- 📱 **Mobile-Friendly**: Responsive design for all devices
- 🌐 **User Sync**: Sync your data across devices

## Run Locally

**Prerequisites:** Node.js 18+

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set environment variables:**
   Create a `.env` file:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. **Run development servers:**
   ```bash
   # Terminal 1: Backend server
   npm run dev:server
   
   # Terminal 2: Frontend dev server
   npm run dev
   ```
   
   Or run both at once:
   ```bash
   npm run dev:all
   ```

4. **Access the app:**
   - Frontend: http://localhost:3001
   - Backend API: http://localhost:3002

## Deploy to Production

### Quick Deploy to Vercel (Recommended)

1. Visit https://vercel.com
2. Sign in with GitHub
3. Import your repository
4. Add environment variables:
   - `VITE_GEMINI_API_KEY`: Your Gemini API Key
   - `VITE_SUPABASE_URL`: Your Supabase URL
   - `VITE_SUPABASE_ANON_KEY`: Your Supabase Anon Key
5. Deploy!

📖 **Detailed guides**: See [docs/部署到Vercel.md](docs/部署到Vercel.md) for complete deployment instructions.

## Project Structure

```
├── App.tsx              # Main React component
├── server.js            # Express backend server
├── services/
│   ├── geminiService.ts # Gemini AI integration
│   └── notebookAPI.ts   # Backend API client
├── types.ts             # TypeScript types
└── utils/
    └── uuid.ts          # UUID generator
```

## Environment Variables

- `VITE_GEMINI_API_KEY`: Your Google Gemini API key (required)
- `VITE_API_BASE_URL`: Backend API URL (optional, auto-detected)
- `PORT`: Backend server port (default: 3002)
- `NODE_ENV`: Environment (development/production)

## License

MIT
