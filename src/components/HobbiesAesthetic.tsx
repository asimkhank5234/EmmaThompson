import { useState, useEffect } from 'react';
import { BookOpen, MapPin, Music, Play, Pause, SkipForward, SkipBack, Search, Compass, Star, Volume2 } from 'lucide-react';
import { historyBooks, travelDestinations, countryPlaylist } from '../data';

export default function HobbiesAesthetic() {
  // Reading States
  const [bookGenreFilter, setBookGenreFilter] = useState<'all' | 'history' | 'finance'>('all');
  
  // Travel States
  const [selectedDestination, setSelectedDestination] = useState(0);

  // Music Jukebox States
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [trackSeconds, setTrackSeconds] = useState(0);
  const [volume, setVolume] = useState(80);

  // Filtered Books
  const filteredBooks = historyBooks.filter(book => 
    bookGenreFilter === 'all' || book.genre === bookGenreFilter
  );

  // Effect to increment track seconds when playing
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setTrackSeconds(prev => (prev >= 290 ? 0 : prev + 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNextTrack = () => {
    setCurrentTrackIndex(prev => (prev + 1) % countryPlaylist.length);
    setTrackSeconds(0);
  };

  const handlePrevTrack = () => {
    setCurrentTrackIndex(prev => (prev - 1 + countryPlaylist.length) % countryPlaylist.length);
    setTrackSeconds(0);
  };

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <section 
      id="hobbies" 
      className="py-20 md:py-24 bg-slate-950 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs text-emerald-400 font-mono uppercase tracking-widest font-semibold bg-emerald-950/60 border border-emerald-900/40 px-3 py-1 rounded-full">
            Passions & After Hours
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium tracking-tight mt-3">
            Bookshelf, <span className="font-serif italic text-emerald-400">Globe Trails</span> & Country Jams
          </h2>
          <p className="text-slate-400 mt-4 text-sm sm:text-base leading-relaxed">
            Quiet luxury is about appreciating excellent craftsmanship in all walks of life. Peek into Emma’s favorite literature, her globe-trotting escapes, and the cozy country tracks she plays on weekends.
          </p>
        </div>

        {/* 3 Bento-style columns for Hobbies */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Column A: Travel Passport Board (4/12 cols) */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between h-full shadow-lg">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="flex items-center text-xs text-emerald-400 font-mono tracking-widest uppercase">
                    <Compass className="h-4 w-4 mr-1.5 text-emerald-400" />
                    Globe Trails Passport
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">Explorer Edition</span>
                </div>

                <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-slate-950 border border-slate-800">
                  <img
                    src={travelDestinations[selectedDestination].image}
                    alt={travelDestinations[selectedDestination].city}
                    className="w-full h-full object-cover transition-all duration-700 animate-in fade-in"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent"></div>
                  <div className="absolute bottom-3 left-3">
                    <span className="inline-flex px-1.5 py-0.5 rounded bg-slate-900/80 backdrop-blur-sm text-[9px] text-slate-400 font-mono">
                      {travelDestinations[selectedDestination].year}
                    </span>
                    <h4 className="text-white font-bold text-sm select-none">
                      {travelDestinations[selectedDestination].city}, {travelDestinations[selectedDestination].country}
                    </h4>
                  </div>
                </div>

                <p className="mt-4 text-xs italic text-slate-300 leading-relaxed min-h-[50px] animate-in fade-in">
                  "{travelDestinations[selectedDestination].description}"
                </p>
              </div>

              {/* Destination Interactive Grid */}
              <div className="mt-8 pt-4 border-t border-slate-800/80">
                <span className="block text-[9px] font-mono uppercase tracking-wider text-slate-500 mb-2">Selected Journeys</span>
                <div className="grid grid-cols-2 gap-2">
                  {travelDestinations.map((dest, index) => (
                    <button
                      key={dest.city}
                      onClick={() => setSelectedDestination(index)}
                      id={`travel-dest-${dest.city.replace(/\s+/g, '-').toLowerCase()}`}
                      className={`text-left p-2 rounded-xl border text-xs transition-all ${
                        selectedDestination === index
                          ? 'bg-emerald-950/40 border-emerald-500 text-emerald-400'
                          : 'bg-slate-950/30 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                      }`}
                    >
                      <span className="block font-semibold truncate leading-none">{dest.city}</span>
                      <span className="block text-[8px] font-mono text-slate-500 mt-1">{dest.country}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Column B: Interactive Bookshelf Curator (4/12 cols) */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between h-full shadow-lg">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="flex items-center text-xs text-emerald-400 font-mono tracking-widest uppercase">
                    <BookOpen className="h-4 w-4 mr-1.5 text-emerald-400" />
                    History & Finance Shelf
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">Curator Choice</span>
                </div>

                {/* Genre filter chips */}
                <div className="flex space-x-1.5 mb-5 p-1 rounded-lg bg-slate-950 border border-slate-800">
                  {(['all', 'history', 'finance'] as const).map(genre => (
                    <button
                      key={genre}
                      onClick={() => setBookGenreFilter(genre)}
                      id={`book-filter-${genre}`}
                      className={`flex-1 text-center py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
                        bookGenreFilter === genre
                          ? 'bg-emerald-500 text-slate-950 font-extrabold shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>

                {/* Vertical Scroll Bookshelf list */}
                <div className="space-y-3 overflow-y-auto max-h-[300px] pr-1 scrollbar-thin scrollbar-thumb-slate-800">
                  {filteredBooks.map((book) => (
                    <div 
                      key={book.title}
                      className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col space-y-2 hover:border-slate-700 transition"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-white font-semibold text-xs sm:text-sm tracking-tight">{book.title}</h4>
                          <span className="text-[10px] text-slate-400 font-medium">By {book.author}</span>
                        </div>
                        <span className={`px-1.5 py-0.5 rounded text-[8px] font-mono font-bold uppercase ${
                          book.genre === 'history' ? 'bg-amber-950/40 text-amber-500' : 'bg-emerald-950/40 text-emerald-400'
                        }`}>
                          {book.genre}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-400 italic leading-snug">
                        "{book.review}"
                      </p>

                      <div className="flex items-center space-x-0.5 self-end">
                        {Array.from({ length: book.rating }).map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-emerald-400 text-emerald-400" />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quote Footer lines */}
              <div className="mt-6 pt-4 border-t border-slate-800/80">
                <span className="block text-[10px] italic text-slate-400 font-serif leading-tight">
                  "Understanding cycles of finance helps plan the future; exploring history teaches patience."
                </span>
                <span className="block text-[8px] font-mono text-emerald-400 mt-1 uppercase tracking-widest">— Emma's Note</span>
              </div>
            </div>
          </div>

          {/* Column C: Interactive Music Jukebox visualizer (4/12 cols) */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-900/40 border border-slate-800 flex flex-col justify-between h-full shadow-lg">
              
              {/* Header */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="flex items-center text-xs text-emerald-400 font-mono tracking-widest uppercase">
                    <Music className="h-4 w-4 mr-1.5 text-emerald-400 animate-bounce" />
                    Emma's Acoustic Jukebox
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 font-mono text-[8px] uppercase font-bold tracking-widest border border-emerald-800/50">
                    {isPlaying ? 'ON AIR' : 'PAUSED'}
                  </span>
                </div>

                {/* Interactive Player Disk/Deck */}
                <div className="relative p-6 rounded-2xl bg-slate-950 border border-slate-800/80 flex flex-col items-center justify-center my-2">
                  
                  {/* CD Disk animation */}
                  <div className={`relative h-28 w-28 rounded-full border bg-slate-900 flex items-center justify-center shadow-inner transition-transform duration-1000 ${
                    isPlaying ? 'animate-spin' : ''
                  }`}>
                    {/* Vinyl look */}
                    <div className="absolute inset-2 rounded-full border border-slate-800/80 bg-slate-950/40"></div>
                    <div className="absolute inset-6 rounded-full border border-slate-800 bg-slate-950"></div>
                    <div className="absolute inset-10 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                      <div className="h-3.5 w-3.5 rounded-full bg-slate-950 border border-emerald-500"></div>
                    </div>
                  </div>

                  {/* Visualizer bars */}
                  <div className="flex items-end justify-center space-x-1 h-8 mt-5">
                    {Array.from({ length: 12 }).map((_, i) => {
                      const heights = isPlaying 
                        ? ['h-2', 'h-6', 'h-4', 'h-7', 'h-3', 'h-8', 'h-5', 'h-6', 'h-2', 'h-7', 'h-4', 'h-2'] 
                        : ['h-1', 'h-1.5', 'h-1', 'h-1.5', 'h-1', 'h-1', 'h-1', 'h-1.5', 'h-1', 'h-1', 'h-1', 'h-1'];
                      const randomDelays = ['0s', '0.2s', '0.4s', '0.1s', '0.3s', '0.5s', '0.2s', '0.4s', '0.3s', '0.1s', '0.5s', '0s'];
                      
                      return (
                        <span 
                          key={i} 
                          style={{
                            animationDelay: randomDelays[i],
                            animationDuration: isPlaying ? '0.8s' : '0s'
                          }}
                          className={`w-0.75 bg-emerald-400 rounded-full transition-all ${heights[i]} ${
                            isPlaying ? 'animate-pulse' : ''
                          }`}
                        ></span>
                      );
                    })}
                  </div>

                  {/* Active Track Title */}
                  <div className="text-center mt-4 w-full px-2">
                    <h4 className="text-white text-xs sm:text-sm font-semibold truncate leading-tight">
                      {countryPlaylist[currentTrackIndex].title}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">
                      {countryPlaylist[currentTrackIndex].artist}
                    </span>
                  </div>

                  {/* Audio slider/time */}
                  <div className="w-full mt-4">
                    <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        style={{ width: `${(trackSeconds / 290) * 100}%` }}
                        className="h-full bg-emerald-500"
                      ></div>
                    </div>
                    <div className="flex justify-between font-mono text-[9px] text-slate-500 mt-1.5">
                      <span>{formatTime(trackSeconds)}</span>
                      <span>{countryPlaylist[currentTrackIndex].duration}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Playback Actions */}
              <div className="pt-4 border-t border-slate-800/60">
                <div className="flex items-center justify-between">
                  
                  {/* Vol widget */}
                  <div className="flex items-center space-x-1.5 text-slate-400">
                    <Volume2 className="h-3.5 w-3.5 text-slate-500" />
                    <span className="text-[9px] font-mono leading-none">{volume}%</span>
                  </div>

                  {/* Main buttons */}
                  <div className="flex items-center space-x-3">
                    <button 
                      onClick={handlePrevTrack} 
                      id="jukebox-prev-btn"
                      className="p-1.5 rounded-lg bg-slate-950 text-slate-400 hover:text-white border border-slate-800/80"
                    >
                      <SkipBack className="h-3.5 w-3.5" />
                    </button>
                    
                    <button 
                      onClick={() => setIsPlaying(!isPlaying)} 
                      id="jukebox-play-btn"
                      className="p-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition shadow"
                    >
                      {isPlaying ? <Pause className="h-4.5 w-4.5" /> : <Play className="h-4.5 w-4.5 fill-slate-950" />}
                    </button>

                    <button 
                      onClick={handleNextTrack} 
                      id="jukebox-next-btn"
                      className="p-1.5 rounded-lg bg-slate-950 text-slate-400 hover:text-white border border-slate-800/80"
                    >
                      <SkipForward className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Visualizer detail */}
                  <span className="text-[9px] font-mono text-slate-500 select-none">Country Folk</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
