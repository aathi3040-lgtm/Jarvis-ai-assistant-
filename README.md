# Jarvis AI — Deploy Steps (Tanglish)

Indha package-la website + backend rendu-me iruku. AI brain work aaga Gemini API key venum.

## 1. Gemini API key edu
1. Google AI Studio open pannu: https://aistudio.google.com/apikey
2. "Create API key" click panni key copy pannu.
3. Key-a yaarukkum anupadha, code-layum podadha.

## 2. GitHub-la code upload pannu
1. GitHub-la pudhu repository create pannu (example: `jarvis-ai`).
2. Indha folder-la irukura ella files-um upload pannu.

## 3. Render-la deploy pannu
1. https://render.com open panni login pannu.
2. **New +** → **Web Service** → un GitHub repo select pannu.
3. Settings:
   - Build Command: `npm install`
   - Start Command: `npm start`
4. **Environment** section-la add pannu:
   - `GEMINI_API_KEY` = un key
   - `GEMINI_MODEL` = `gemini-2.0-flash`
5. **Create Web Service** click pannu.

Konja nerathula `https://jarvis-ai-xxxx.onrender.com` maari public link kedakkum. Andha link-la AI chat ellarukkum work aagum.

## Local-la run panna
```bash
GEMINI_API_KEY=your_key npm start
```
Apram browser-la http://localhost:3000 open pannu.

## Notes
- Free Render service konja neram use pannama irundha sleep aagum; first open panna konjam slow-a irukum.
- Gemini free limit mudinja AI reply varadhu; appa quota check pannanum.
- Weather button Open-Meteo use pandradhu, adhukku key thevai illa.
