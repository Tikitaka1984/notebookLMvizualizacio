/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  BookOpen, 
  Layout, 
  Image as ImageIcon, 
  Map as MapIcon, 
  Film, 
  Columns, 
  FileText, 
  Copy, 
  Check, 
  History, 
  GraduationCap,
  Settings2,
  Sparkles,
  ChevronRight,
  Info,
  FileUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type VisualFormat = 
  | 'Slide Deck' 
  | 'Infographic' 
  | 'Comic' 
  | 'Atlas/Map' 
  | 'Documentary' 
  | 'Museum Panel' 
  | 'Tourism Brochure' 
  | 'Scientific Diagram';

type WorkMode = 'Gyors' | 'Tanári' | 'Mester' | 'Hibrid';

interface PromptResult {
  style: string;
  mainPrompt: string;
  infographic?: string;
  slide?: string;
  explanation?: string;
}

// --- Constants & Logic ---

const FORMAT_CONFIGS: Record<VisualFormat, { icon: React.ReactNode; label: string }> = {
  'Slide Deck': { icon: <Layout className="w-4 h-4" />, label: 'Dia / Slide' },
  'Infographic': { icon: <Columns className="w-4 h-4" />, label: 'Infografika' },
  'Comic': { icon: <ImageIcon className="w-4 h-4" />, label: 'Képregény' },
  'Atlas/Map': { icon: <MapIcon className="w-4 h-4" />, label: 'Atlasz / Térkép' },
  'Documentary': { icon: <Film className="w-4 h-4" />, label: 'Dokumentumfilm' },
  'Museum Panel': { icon: <History className="w-4 h-4" />, label: 'Múzeumi panel' },
  'Tourism Brochure': { icon: <BookOpen className="w-4 h-4" />, label: 'Brosúra' },
  'Scientific Diagram': { icon: <Settings2 className="w-4 h-4" />, label: 'Tudományos ábra' },
};

const getStyleForTopic = (topic: string, format: VisualFormat): string => {
  const lowerTopic = topic.toLowerCase();
  
  if (lowerTopic.includes('háború') || lowerTopic.includes('csata') || lowerTopic.includes('történet')) {
    return 'Historical Educational Comic Style';
  }
  if (lowerTopic.includes('gazdaság') || lowerTopic.includes('társadalom') || lowerTopic.includes('rendszer')) {
    return 'Infographic Documentary Style';
  }
  if (lowerTopic.includes('hegy') || lowerTopic.includes('folyó') || lowerTopic.includes('térkép')) {
    return 'Atlas / Map Visualization Style';
  }
  if (lowerTopic.includes('sejt') || lowerTopic.includes('atom') || lowerTopic.includes('kísérlet')) {
    return 'Scientific Diagram Style';
  }
  if (lowerTopic.includes('múzeum') || lowerTopic.includes('lelet') || lowerTopic.includes('örökség')) {
    return 'Museum Exhibition Style';
  }
  if (lowerTopic.includes('turizmus') || lowerTopic.includes('város') || lowerTopic.includes('utazás')) {
    return 'Travel Magazine Editorial Style';
  }

  // Default logic based on format
  switch (format) {
    case 'Slide Deck': return 'Modern Educational Animation Style';
    case 'Infographic': return 'Process Infographic Style';
    case 'Comic': return 'Educational Comic Style';
    case 'Atlas/Map': return 'Physical Geography Landscape Illustration';
    case 'Documentary': return 'Documentary Editorial Style';
    case 'Museum Panel': return 'Museum Exhibition Style';
    case 'Tourism Brochure': return 'Modern Tourism Marketing Style';
    case 'Scientific Diagram': return 'Conceptual Illustration Style';
    default: return 'Modern Educational Animation Style';
  }
};

const generatePrompt = (topic: string, format: VisualFormat, mode: WorkMode, level: string): PromptResult => {
  const style = getStyleForTopic(topic, format);
  
  let composition = "panel-based layout with clear hierarchy";
  let colorPalette = "professional, high contrast for readability";
  let features = "clear labeling, icon-based legends, simplified shapes";
  let extra = "";

  if (format === 'Tourism Brochure') {
    composition = "appealing layout, highlights key attractions and information";
    colorPalette = "inviting color palette, vibrant imagery";
    features = "high resolution, clear calls to action";
    extra = "Goal: Create an inviting and informative tourism guide.";
  }

  const basePrompt = `Create a ${format} about "${topic}" for ${level} students. 
Visual Style: ${style}. 
Composition: ${composition}. 
Color Palette: ${colorPalette}. 
Features: ${features}. 
${extra || 'Goal: Educational clarity and concept organization.'}`;

  const hibridPrompt = `Oktatási célú ${format} készítése a következő témában: "${topic}". 
Célcsoport: ${level}. 
Visual Style: ${style}. 
Composition: ${format === 'Tourism Brochure' ? composition : 'clean layout, central diagram with labels, 16:9 aspect ratio'}. 
Lighting: ${format === 'Tourism Brochure' ? 'vibrant natural lighting' : 'soft studio lighting'}, high resolution. 
Color Palette: ${colorPalette}. 
Layout: ${format === 'Tourism Brochure' ? 'magazine-style layout, clear sections' : 'grid-based, logical flow with arrows and connectors'}.
Features: ${features}.`;

  const result: PromptResult = {
    style,
    mainPrompt: mode === 'Hibrid' ? hibridPrompt : basePrompt,
  };

  if (mode === 'Tanári' || mode === 'Mester') {
    result.explanation = `Ez a vizualizáció segít a diákoknak a(z) ${topic} témakörének strukturált feldolgozásában. A(z) ${style} stílus biztosítja az esztétikus, mégis fókuszált megjelenést, ami nem vonja el a figyelmet a lényegről.`;
  }

  if (mode === 'Mester') {
    result.infographic = `Infographic version: Detailed process map of ${topic}, ${style}, icon-heavy, vertical layout.`;
    result.slide = `Slide version: Minimalist presentation slide for ${topic}, ${style}, focus on one key concept per slide.`;
  }

  return result;
};

// --- Components ---

const CopyButton = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button 
      onClick={handleCopy}
      className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium transition-colors bg-white/10 hover:bg-white/20 rounded-md border border-white/10"
    >
      {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
      {copied ? 'Másolva!' : 'Másolás'}
    </button>
  );
};

export default function App() {
  const [topic, setTopic] = useState('Magyarország a kora újkorban (1490–1711)');
  const [format, setFormat] = useState<VisualFormat>('Infographic');
  const [mode, setMode] = useState<WorkMode>('Hibrid');
  const [level, setLevel] = useState('9–10. évfolyam');
  const [showHistoryNotes, setShowHistoryNotes] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const result = useMemo(() => generatePrompt(topic, format, mode, level), [topic, format, mode, level]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-300 font-sans selection:bg-emerald-500/30">
      {/* Header */}
      <header className="border-b border-white/5 bg-black/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-black" />
            </div>
            <h1 className="font-semibold text-white tracking-tight">NotebookLM Studio Designer</h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowHistoryNotes(!showHistoryNotes)}
              className={`text-xs font-medium px-4 py-2 rounded-full transition-all ${showHistoryNotes ? 'bg-emerald-500 text-black' : 'bg-white/5 hover:bg-white/10 text-zinc-400'}`}
            >
              {showHistoryNotes ? 'Prompt Tervező' : 'Történelem Jegyzet'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {showHistoryNotes ? (
            <motion.div 
              key="notes"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* History Content Section */}
              <section className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8 md:p-12 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                  <History className="w-64 h-64" />
                </div>
                
                <div className="relative z-10 max-w-3xl">
                  <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4 block">Tanulói Jegyzet & Infografika-vázlat</span>
                  <h2 className="text-4xl md:text-5xl font-light text-white mb-8 leading-tight">
                    Magyarország a kora újkorban <span className="italic font-serif text-emerald-400/80">(1490–1711)</span>
                  </h2>

                  <div className="space-y-10">
                    {/* Section 1 */}
                    <div className="border-l-2 border-emerald-500/30 pl-6 space-y-4">
                      <h3 className="text-xl font-medium text-white">1. A Jagelló-kor és a mohácsi vész (1490–1526)</h3>
                      <ul className="space-y-2 text-zinc-400 list-disc list-inside marker:text-emerald-500">
                        <li>Központi hatalom gyengülése Mátyás után (II. Ulászló, II. Lajos).</li>
                        <li>Dózsa-féle parasztfelkelés (1514) és a Werbőczy-féle Tripartitum (nemesi jogok).</li>
                        <li>Mohácsi csata (1526. augusztus 29.): a középkori magyar állam bukása.</li>
                      </ul>
                    </div>

                    {/* Section 2 */}
                    <div className="border-l-2 border-emerald-500/30 pl-6 space-y-4">
                      <h3 className="text-xl font-medium text-white">2. Az ország három részre szakadása (1541)</h3>
                      <ul className="space-y-2 text-zinc-400 list-disc list-inside marker:text-emerald-500">
                        <li>Buda török kézre kerülése (1541): állandósul a hódoltság.</li>
                        <li>Királyi Magyarország (Habsburg-uralom), Erdélyi Fejedelemség (vazallus, de önálló), Török Hódoltság.</li>
                        <li>Várháborúk kora (Eger, Szigetvár védelme).</li>
                      </ul>
                    </div>

                    {/* Section 3 */}
                    <div className="border-l-2 border-emerald-500/30 pl-6 space-y-4">
                      <h3 className="text-xl font-medium text-white">3. Reformáció és ellenreformáció</h3>
                      <ul className="space-y-2 text-zinc-400 list-disc list-inside marker:text-emerald-500">
                        <li>A protestantizmus terjedése (Károli Gáspár – Vizsolyi Biblia).</li>
                        <li>A katolikus megújulás (Pázmány Péter tevékenysége).</li>
                        <li>Kulturális virágzás: iskolák alapítása, magyar nyelvű irodalom kezdetei.</li>
                      </ul>
                    </div>

                    {/* Section 4 */}
                    <div className="border-l-2 border-emerald-500/30 pl-6 space-y-4">
                      <h3 className="text-xl font-medium text-white">4. A török kiűzése és a Rákóczi-szabadságharc</h3>
                      <ul className="space-y-2 text-zinc-400 list-disc list-inside marker:text-emerald-500">
                        <li>Buda visszafoglalása (1686) és a karlócai béke (1699).</li>
                        <li>Habsburg abszolutizmus elleni elégedetlenség.</li>
                        <li>Rákóczi-szabadságharc (1703–1711): a kuruc küzdelmek és a szatmári béke.</li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-12 p-6 bg-emerald-500/5 rounded-2xl border border-emerald-500/20">
                    <h4 className="flex items-center gap-2 text-emerald-400 font-semibold mb-4">
                      <Info className="w-4 h-4" /> Infografika-vázlat tippek diákoknak
                    </h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      Használj egy központi térképet, amely mutatja a három részre szakadt országot. A széleken helyezz el egy idővonalat 1526-tól 1711-ig. Különítsd el színekkel a Habsburg, a Török és az Erdélyi területeket. Használj ikonokat a várakhoz (bástya), a valláshoz (biblia/kereszt) és a csatákhoz (kardok).
                    </p>
                  </div>
                </div>
              </section>
            </motion.div>
          ) : (
            <motion.div 
              key="designer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Controls Sidebar */}
              <aside className="lg:col-span-4 space-y-6">
                <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6 space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-500 flex items-center gap-2">
                      <Sparkles className="w-3 h-3" /> Téma / Tantárgy
                    </label>
                    <input 
                      type="text" 
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
                      placeholder="Pl. Sejtosztódás, Mohácsi csata..."
                    />
                  </div>

          {/* FÁJLFELTÖLTÉS SZEKCIÓ */}
          <div className="space-y-2 mt-4">
            <label className="text-[10px] uppercase tracking-widest font-bold text-gray-300">FÁJL FELTÖLTÉS (PDF)</label>
            <input
              type="file"
              id="fileInput"
              accept=".pdf"
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  const fileName = e.target.files[0].name;
                  setTopic(`[PDF: ${fileName}] `);
                }
              }}
              className="hidden"
            />
            <button
              onClick={() => document.getElementById('fileInput')?.click()}
              className="w-full bg-emerald-500 hover:bg-emerald-600 border border-white/10 rounded-xl p-2 text-white text-sm font-bold flex items-center justify-center gap-2"
            >
              <FileUp size={16} /> PDF választása
            </button>
          </div>

                  <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-500">Vizuális Forma</label>
                    <div className="grid grid-cols-2 gap-2">
                      {(Object.keys(FORMAT_CONFIGS) as VisualFormat[]).map((f) => (
                        <button
                          key={f}
                          onClick={() => setFormat(f)}
                          className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-[11px] font-medium transition-all border ${
                            format === f 
                              ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400' 
                              : 'bg-black/40 border-white/5 text-zinc-500 hover:border-white/20'
                          }`}
                        >
                          {FORMAT_CONFIGS[f].icon}
                          {FORMAT_CONFIGS[f].label}
                        </button>
                      ))}
                    </div>

          {/* JAV ASLAT / FEJLESZTÉS SZEKCIÓ */}
          <div className="space-y-3 mt-6 border-t border-white/10 pt-6">
            <label className="text-[10px] uppercase tracking-widest font-bold text-blue-300">📝 Javaslat / Fejlesztés
            </label>
            <input
              type="text"
              placeholder="Pl. több példa, más stílus, rövidebb forma..."
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              className="w-full bg-black/30 border border-blue-400/50 rounded-lg p-2 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-blue-300"
            />
            <button
              onClick={() => {
                if (feedbackText.trim()) {
                  setFeedbackMessage('Javaslat érkezve! Köszönjük!');
                  setFeedbackText('');
                  setTimeout(() => setFeedbackMessage(''), 3000);
                }
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 border border-white/5 rounded-lg p-2 text-white text-sm font-bold"
            >
              ✅ Javaslat küldése
            </button>
            {feedbackMessage && (
              <p className="text-xs text-green-400 font-semibold text-center">{feedbackMessage}</p>
            )}
          </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-500">Munkamód</label>
                    <div className="flex flex-wrap gap-2">
                      {(['Gyors', 'Tanári', 'Mester', 'Hibrid'] as WorkMode[]).map((m) => (
                        <button
                          key={m}
                          onClick={() => setMode(m)}
                          className={`px-4 py-2 rounded-full text-[11px] font-medium transition-all border ${
                            mode === m 
                              ? 'bg-white text-black border-white' 
                              : 'bg-black/40 border-white/5 text-zinc-500 hover:border-white/20'
                          }`}
                        >
                          {m} mód
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-500">Célcsoport</label>
                    <select 
                      value={level}
                      onChange={(e) => setLevel(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-colors appearance-none"
                    >
                      <option>Általános iskola (felső tagozat)</option>
                      <option>9–10. évfolyam</option>
                      <option>11–12. évfolyam (érettségi)</option>
                      <option>Felsőoktatás</option>
                    </select>
                  </div>
                </div>

                <div className="p-6 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
                  <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" /> Tanári Tipp
                  </h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    A NotebookLM Studio-ban a generált képeket érdemes "Educational Comic" vagy "Infographic Documentary" stílusban kérni, mert ezek adják a legtisztább didaktikai kimenetet.
                  </p>
                </div>
              </aside>

              {/* Results Area */}
              <div className="lg:col-span-8 space-y-6">
                <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8 space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <h3 className="text-xl font-medium text-white">Generált Prompt</h3>
                      <p className="text-xs text-zinc-500">Másold be közvetlenül a NotebookLM Studio-ba.</p>
                    </div>
                    <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">{result.style}</span>
                    </div>
                  </div>

                  {/* Main Prompt Block */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Alapértelmezett Prompt</span>
                      <CopyButton text={result.mainPrompt} />
                    </div>
                    <div className="bg-black/60 border border-white/5 rounded-2xl p-6 font-mono text-sm text-zinc-300 leading-relaxed whitespace-pre-wrap">
                      {result.mainPrompt}
                    </div>
                  </div>

                  {/* Optional Variants */}
                  {mode === 'Mester' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Infografika Változat</span>
                          <CopyButton text={result.infographic || ''} />
                        </div>
                        <div className="bg-black/40 border border-white/5 rounded-xl p-4 text-xs text-zinc-400 italic">
                          {result.infographic}
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Dia Változat</span>
                          <CopyButton text={result.slide || ''} />
                        </div>
                        <div className="bg-black/40 border border-white/5 rounded-xl p-4 text-xs text-zinc-400 italic">
                          {result.slide}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Explanation */}
                  {result.explanation && (
                    <div className="pt-6 border-t border-white/5">
                      <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <FileText className="w-3 h-3" /> Módszertani Megjegyzés
                      </h4>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {result.explanation}
                      </p>
                    </div>
                  )}
                </div>

                {/* Quick Actions */}
                <div className="flex items-center gap-4">
                  <button className="flex-1 bg-white hover:bg-zinc-200 text-black font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 text-sm">
                    Új Prompt Generálása <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-white/5 text-center">
        <p className="text-[10px] text-zinc-600 uppercase tracking-[0.2em]">
          NotebookLM Studio Prompt Designer &copy; 2026 &bull; Oktatási Segédanyag
        </p>
      </footer>
    </div>
  );
}
