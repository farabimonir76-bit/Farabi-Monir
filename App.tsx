/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useMemo, useEffect } from 'react';
import { VOICE_DATA } from './constants';
import Carousel3D from './components/Carousel3D';
import GridView from './components/GridView';
import FilterBar from './components/FilterBar';
import VoiceFinder from './components/VoiceFinder';
import AiResultCard from './components/AiResultCard';
import { FilterState, AiRecommendation } from './types';
import { Info } from 'lucide-react';

const GHOST_STORY_DEMO: AiRecommendation = {
  voiceNames: ['Algenib', 'Zubenelgenubi', 'Sadachbia'],
  systemInstruction: `## Director's Notes
- **Voice**: Algenib
- **Tone**: Read aloud in a warm, storytelling, and slightly spooky horror tone.
- **Pacing**: Speak slowly and clearly, with slight pauses between sentences for suspense.
- **Narration Style**: Imagine a scared little girl narrating or a warm storyteller with moments of whispering for suspense.
- **Vocal Effects**: Maintain a subtle trembling in the voice for scary moments and emphasize suspenseful lines.
`,
  sampleText: `হ্যালো লিসেনারস…
আপনি শুনছেন RJ FM_BhootDotCom। আমি RJ রাজু।

আজকের রাতটা অন্যরকম…
কারণ আজ আমরা কথা বলবো এমন এক জিনের গল্প নিয়ে,
যার নাম শুনলেই অনেকের বুক কেঁপে ওঠে—আশিক জ্বিন।

আজকের ঘটনাটি আমাদের কাছে পাঠিয়েছেন—
ঢাকার এক প্রান্ত থেকে।
তিনি বললেন, সাহস পেতে কয়েক বছর লেগেছে।
সবকিছু শুরু হয়েছিল খুব সাধারণভাবে।

একাকীত্ব। নীরব রাত।
ফোনে এক অচেনা মেসেজ:
“তুমি কি আমাকে শুনতে পাচ্ছ?”

প্রথমে তিনি ভেবেছিলেন, ভুল নাম্বার।
কিন্তু অদ্ভুতভাবে—মেসেজের কণ্ঠ জানে তার সব গোপন কথা।
প্রতিটি কথা যেন তার মনের দরজা খুলে দিয়েছে।
প্রথমবারের মতো তিনি ভয় পেলেন, কিন্তু সেই ভয় তার কৌতূহলকে আরও বাড়িয়ে দিল।

যত দিন গেল, আশিক জ্বিনের উপস্থিতি আরও দৃঢ় হলো।
দিনে সব স্বাভাবিক।
কিন্তু রাত হলেই—ঘর যেন ধীরে ধীরে অন্য রূপ নিতে শুরু করল।
ছোট ছোট জিনিসগুলি নিজের জায়গা থেকে সরতে শুরু করল—মেঝেতে বই পড়ে, টেবিলে কাপ ভেঙে গিয়েছিল, কোনো কোনো রাতে খাটের চাদর অদ্ভুতভাবে ভাঁজ হয়ে বসে থাকতো।

এক রাত, সে দেখল আয়নায় নিজের প্রতিচ্ছবি পরিবর্তিত হচ্ছে।
প্রথমে শুধু চোখের দিকে অদ্ভুত আলোর ছায়া।
কিন্তু ধীরে ধীরে মুখে হালকা হাসি, চোখে অদ্ভুত উজ্জ্বলতা।
মোবাইল বার্তা—রাত তিনটায় বারবার:
“আমি পাশে আছি, তোমার জন্য অপেক্ষা করছি।”

প্রচেষ্টা করেও সে বুঝতে পারছিল না, এই কণ্ঠটা কিভাবে ঘরের চারপাশে ঘুরে বেড়াচ্ছে।
কিছুই স্থির নয়।
একবার সে চেষ্টা করল ঘর থেকে পালানোর,
কিন্তু দরজা নিজে বন্ধ, জানালা বন্ধ।
কণ্ঠ বলল:
“চেষ্টা করো পালাতে… তুমি পারবে না।”

তার ঘুম, খাওয়া-দাওয়া, দৈনন্দিন জীবন ধীরে ধীরে ভেঙে যেতে শুরু করল।
প্রথমে ভালোবাসা মনে হয়।
কিন্তু ক্রমেই ভয় হয়ে ওঠে।
একটি চিঠি ঘরের মেঝেতে।
কোনও কলমের চিহ্ন নেই।
কেবল লেখা: “শুধু আমার জন্য অপেক্ষা করো।”

পরবর্তী দিনগুলোতেও একই ঘটনা—
ফোনে মেসেজ, ঘরের নীরবতা ভেঙে ছোট ছোট নড়াচড়া।
কখনও কখনও অনুভূত হয়েছিল যেন কেউ তার পাশে বসে আছে।
প্রতিবার সে ফিরে তাকালেও—কেউ নেই।
কিন্তু তার মনের গভীরে একটা অদ্ভুত টান অনুভূত হয়—ভয় আর কৌতূহলের মিশ্রণ।

এটাই আশিক জ্বিনের কৌশল—প্রথমে ভালোবাসা দেখানো।
তারপর ধীরে ধীরে জীবন দখল করা।
প্রতিটি রাতে, প্রতিটি ফিসফিসে, প্রতিটি অদ্ভুত ঘটনা তাকে আরও কাছে টেনে নিয়ে যায়।

এক রাত, সে ঘুমের মধ্যে দেখতে পেল—আশিক জ্বিন তার শোবার ঘরে বসে আছে।
মুখে শান্ত হাসি, চোখে অদ্ভুত উজ্জ্বলতা।
তাকে ঘিরে ঘরের বাতাস ঘুরছে, কিছু অদ্ভুত শক্তি যেন ঘরের প্রতিটি কোণ স্পর্শ করছে।

এক মুহূর্তে সে বুঝল—এটা শুধু গল্প নয়।
তার জীবনের সব নিয়ন্ত্রণ হারিয়ে গেছে।
প্রচেষ্টা করেও নিজেকে নিরাপদ মনে হচ্ছিল না।

পরবর্তী দিনে সব কিছু স্বাভাবিক মনে হলেও, তার মন জানে—কিছু বদলেছে।
আয়নায় হালকা হাসি।
কেউ নেই।
কিন্তু স্পষ্টভাবে বোঝা যায়—সে এখনও এখানে আছে।

একটি চিঠি তার টেবিলে।
“আজ রাতে দেখা হবে। তুমি আমার জন্য প্রস্তুত থাক।”

পরবর্তী রাতের ঘটনা:
তিনি ঘুমের মধ্যে শুনলেন—কারো নিঃশ্বাস তার কানের পাশে।
শরীর অচল হয়ে গেল।
কণ্ঠ বলল:
“ভয় পেও না… আমি শুধু তোমার ভালোবাসা চাই।”
কিন্তু এই ভালোবাসা ছিল ভয়ঙ্কর।
প্রতিটি ভালোবাসার কথা যেন ঘরে নতুন কোলাহল তৈরি করছে।

কিছুদিন পর, সে জানল—যে ভালোবাসা আশিক জ্বিন দেখায়, সেটা মানুষকে ধীরে ধীরে নিয়ন্ত্রণ করতে পারে।
যদি কেউ তার ভালোবাসা প্রত্যাখ্যান করে—তার জীবন দুঃস্বপ্নে রূপান্তরিত হয়।

পরবর্তী সকালে ঘর ফাঁকা।
কিন্তু আয়নায়—হালকা হাসি।
কেউ নেই, কিন্তু স্পষ্টভাবে অনুভব করা যায়—সে এখনও এখানে আছে।

লিসেনারস…
আশিক জ্বিন ভালোবাসে, কিন্তু তার ভালোবাসা ভয় হয়ে ওঠে।
যদি সে কখনো আপনার প্রেমিক, বন্ধু, বা প্রতিবেশী হয়ে আসে—
আপনার জীবন আর আগের মতো থাকবে না।

আমি RJ রাজু,
আপনি শুনছিলেন RJ FM_BhootDotCom।
আবার দেখা হবে—আরেকটি ভয়ের গল্প নিয়ে।`,
};

const App: React.FC = () => {
  const [playingVoice, setPlayingVoice] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<AiRecommendation | null>(GHOST_STORY_DEMO);
  const [isAiCardVisible, setIsAiCardVisible] = useState(true);
  const [showVoiceFinder, setShowVoiceFinder] = useState(false);
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('grid');
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Carousel state
  const [activeIndex, setActiveIndex] = useState(0);

  const [filters, setFilters] = useState<FilterState>({
    gender: 'All',
    pitch: 'All',
    search: '',
  });

  // Theme Management
  useEffect(() => {
    if (isDarkMode) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const uniqueGenders = useMemo(() => Array.from(new Set(VOICE_DATA.map(v => v.analysis.gender))).sort(), []);
  const uniquePitches = useMemo(() => Array.from(new Set(VOICE_DATA.map(v => v.analysis.pitch))).sort(), []);

  const filteredVoices = useMemo(() => {
    let baseData = VOICE_DATA;
    if (aiResult) {
       const recommended = aiResult.voiceNames
          .map(name => VOICE_DATA.find(v => v.name === name))
          .filter((v): v is typeof VOICE_DATA[0] => !!v);
       // Add the rest of the voices after the recommended ones for the Grid view
       const remaining = baseData.filter(v => !aiResult.voiceNames.includes(v.name));
       return recommended.length > 0 ? [...recommended, ...remaining] : baseData;
    }

    return baseData.filter(voice => {
      const matchGender = filters.gender === 'All' || voice.analysis.gender === filters.gender;
      const matchPitch = filters.pitch === 'All' || voice.analysis.pitch === filters.pitch;
      
      const searchLower = filters.search.toLowerCase();
      const matchSearch = filters.search === '' || 
        voice.name.toLowerCase().includes(searchLower) || 
        voice.characteristics.some(c => c.toLowerCase().includes(searchLower)) ||
        voice.analysis.characteristics.some(c => c.toLowerCase().includes(searchLower)) ||
        voice.analysis.gender.toLowerCase().startsWith(searchLower) ||
        voice.pitch.toLowerCase().includes(searchLower) ||
        voice.analysis.pitch.toLowerCase().includes(searchLower);

      return matchGender && matchPitch && matchSearch;
    });
  }, [filters, aiResult]);

  useEffect(() => {
    setActiveIndex(0);
  }, [filteredVoices.length]);

  const handlePlayToggle = (voiceName: string) => {
    setPlayingVoice(current => current === voiceName ? null : voiceName);
  };

  const clearAiResult = () => {
    setAiResult(null);
    setIsAiCardVisible(false);
    setFilters({ ...filters, search: '' });
  };

  const isModalOpen = showVoiceFinder || (aiResult && isAiCardVisible);

  return (
    <div className="h-screen w-screen bg-[#FDFDFD] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 font-sans overflow-hidden flex flex-col relative transition-colors duration-300">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-50 dark:bg-blue-900/20 blur-3xl opacity-60"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-50 dark:bg-purple-900/20 blur-3xl opacity-50"></div>
      </div>

      {/* Main App Content - aria-hidden and inert when modal is open */}
      <div 
        className="flex flex-col flex-1 overflow-hidden" 
        aria-hidden={isModalOpen}
        // @ts-ignore - 'inert' is a standard attribute but might not be in all TS types yet
        inert={isModalOpen ? '' : undefined}
        style={isModalOpen ? { pointerEvents: 'none' } : {}}
      >
        <FilterBar 
          filters={filters}
          onFilterChange={setFilters}
          uniqueGenders={uniqueGenders}
          uniquePitches={uniquePitches}
          onOpenAiCasting={() => setShowVoiceFinder(true)}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          isDarkMode={isDarkMode}
          toggleTheme={toggleTheme}
        />

        <main className="flex-1 relative flex flex-col overflow-hidden">
              {filteredVoices.length > 0 ? (
                  viewMode === 'carousel' ? (
                    <div className="w-full flex-1 flex items-center justify-center pb-8 min-h-0">
                         <Carousel3D 
                            voices={filteredVoices}
                            activeIndex={activeIndex}
                            onChange={setActiveIndex}
                            playingVoice={playingVoice}
                            onPlayToggle={handlePlayToggle}
                            disabled={isModalOpen}
                         />
                    </div>
                  ) : (
                    <div className="flex-1 overflow-y-auto">
                      <GridView 
                          voices={filteredVoices}
                          playingVoice={playingVoice}
                          onPlayToggle={handlePlayToggle}
                      />
                    </div>
                  )
              ) : (
                  <div className="w-full h-full flex items-center justify-center pb-24">
                      <div className="text-center animate-fade-in">
                          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 mb-6 shadow-sm">
                              <Info size={32} className="text-zinc-300 dark:text-zinc-500" />
                          </div>
                          <h3 className="text-xl font-serif text-zinc-900 dark:text-white mb-2">No voices found</h3>
                          <p className="text-zinc-500 dark:text-zinc-400 mb-6">Try adjusting your filters or use AI Match.</p>
                          <button 
                              onClick={() => setShowVoiceFinder(true)}
                              className="px-4 py-2 bg-zinc-900 dark:bg-indigo-600 text-white rounded-full text-sm font-medium hover:bg-zinc-800 dark:hover:bg-indigo-500 transition-colors"
                          >
                              Open AI Casting
                          </button>
                      </div>
                  </div>
              )}
              
              {!aiResult && filteredVoices.length > 0 && viewMode === 'carousel' && (
                  <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none">
                      <p className="text-xs text-zinc-400 dark:text-zinc-500 font-medium tracking-widest uppercase bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm inline-block px-3 py-1 rounded-full border border-white/50 dark:border-zinc-800">
                          {activeIndex + 1} / {filteredVoices.length}
                      </p>
                  </div>
              )}
        </main>
      </div>

      {/* Modals are rendered outside the aria-hidden container */}
      {showVoiceFinder && (
        <VoiceFinder 
            voices={VOICE_DATA}
            onRecommendation={(rec) => {
                if (rec) {
                    setAiResult(rec);
                    setIsAiCardVisible(true);
                    setFilters(prev => ({ ...prev, search: '' })); 
                }
                setShowVoiceFinder(false);
            }}
            onClose={() => setShowVoiceFinder(false)}
        />
      )}

      {aiResult && isAiCardVisible && (
          <div 
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-zinc-900/60 backdrop-blur-sm animate-fade-in"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ai-result-title"
          >
             <div className="absolute inset-0" onClick={clearAiResult}></div>
             <div className="relative w-full max-w-5xl animate-slide-up max-h-[90vh] overflow-hidden rounded-2xl">
                 <AiResultCard 
                    result={aiResult} 
                    voices={VOICE_DATA.filter(v => aiResult.voiceNames.includes(v.name))} 
                    onClose={clearAiResult} 
                 />
             </div>
          </div>
      )}

    </div>
  );
};

export default App;
