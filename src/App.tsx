/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Cloud, 
  Sun, 
  CloudRain, 
  Zap, 
  Calendar, 
  Utensils, 
  Compass, 
  ArrowRight,
  Wind,
  Droplets,
  ChevronRight,
  Loader2,
  Sparkles,
  Info
} from 'lucide-react';
import { ATTRACTIONS, RESTAURANTS } from './constants';
import { Attraction, Restaurant, WeatherData, ItineraryPlan } from './types';
import { getLegazpiWeather, planItinerary } from './services/geminiService';

export default function App() {
  const [activeTab, setActiveTab] = useState<'attractions' | 'restaurants' | 'planner'>('attractions');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(true);
  const [plannerInput, setPlannerInput] = useState('');
  const [plannedItinerary, setPlannedItinerary] = useState<ItineraryPlan | null>(null);
  const [isPlanning, setIsPlanning] = useState(false);

  useEffect(() => {
    async function fetchWeather() {
      const data = await getLegazpiWeather();
      setWeather(data);
      setLoadingWeather(false);
    }
    fetchWeather();
  }, []);

  const handlePlanItinerary = async () => {
    if (!plannerInput.trim()) return;
    setIsPlanning(true);
    const plan = await planItinerary(plannerInput);
    if (plan) {
      setPlannedItinerary(plan);
    }
    setIsPlanning(false);
  };

  const getWeatherIcon = (icon: string) => {
    switch (icon.toLowerCase()) {
      case 'sun': return <Sun className="w-8 h-8 text-yellow-400" />;
      case 'rain': return <CloudRain className="w-8 h-8 text-blue-400" />;
      case 'storm': return <Zap className="w-8 h-8 text-purple-400" />;
      default: return <Cloud className="w-8 h-8 text-gray-400" />;
    }
  };

  return (
    <div className="min-h-screen font-sans">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/seed/legazpi-hero/1920/1080?blur=2" 
            alt="Mayon Volcano" 
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-warm-paper" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-serif text-6xl md:text-8xl font-medium text-white mb-6 tracking-tight shadow-sm text-balance italic">
              LEGAZPI <span className="text-leaf-green italic not-italic font-light">EXPLORE</span>
            </h1>
            <p className="font-serif text-xl md:text-2xl text-white/90 mb-8 font-light max-w-2xl mx-auto text-pretty italic">
              Discover the symmetric beauty of Mayon and the vibrant culture of Albay.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button 
                onClick={() => document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-forest-green hover:bg-leaf-green text-white rounded-full font-medium transition-all flex items-center gap-2 group border border-white/10"
              >
                Start Exploring <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Floating Weather Widget */}
        <div className="absolute bottom-12 right-4 md:right-12 z-20">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 shadow-2xl text-white min-w-[240px]"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif italic text-sm uppercase tracking-widest text-white/70">Legalzpi Weather</h3>
              <MapPin className="w-4 h-4 text-leaf-green" />
            </div>
            {loadingWeather ? (
              <div className="flex items-center gap-3">
                <Loader2 className="w-6 h-6 animate-spin text-leaf-green" />
                <span className="text-sm font-serif italic">Fetching data...</span>
              </div>
            ) : weather ? (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  {getWeatherIcon(weather.icon)}
                  <div>
                    <span className="text-4xl font-serif font-light">{Math.round(weather.temp)}°C</span>
                    <p className="text-sm font-serif italic text-white/80">{weather.condition}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-blue-200" />
                    <span className="text-xs font-serif">{weather.humidity}% Humidity</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wind className="w-4 h-4 text-emerald-200" />
                    <span className="text-xs font-serif">{weather.windSpeed} km/h</span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm">Weather data unavailable</p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Main Content Sections */}
      <main id="explore" className="max-w-7xl mx-auto px-4 py-20">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16 p-1 bg-white rounded-2xl shadow-sm border border-gray-100 max-w-fit mx-auto">
          {[
            { id: 'attractions', icon: <Compass className="w-4 h-4" />, label: 'Discover' },
            { id: 'restaurants', icon: <Utensils className="w-4 h-4" />, label: 'Dining' },
            { id: 'planner', icon: <Calendar className="w-4 h-4" />, label: 'Planner' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all font-medium ${
                activeTab === tab.id 
                  ? 'bg-forest-green text-white shadow-lg shadow-forest-green/20' 
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'attractions' && (
            <motion.div
              key="attractions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <div className="lg:col-span-3 mb-4">
                <h2 className="font-serif text-4xl font-bold mb-2">Must-Visit Spots</h2>
                <p className="font-serif italic text-gray-600">Explore the natural and historical wonders of Albay.</p>
              </div>
              {ATTRACTIONS.map((item, idx) => (
                <div key={item.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-forest-green">
                      {item.category}
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-2 text-gray-500 text-xs mb-2 font-serif italic">
                      <MapPin className="w-3 h-3" />
                      {item.location}
                    </div>
                    <h3 className="font-serif text-2xl font-bold mb-3 group-hover:text-forest-green transition-colors">{item.name}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 font-serif">{item.description}</p>
                    <button className="mt-6 flex items-center gap-2 text-forest-green font-bold text-sm group/btn font-serif italic">
                      View Details <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'restaurants' && (
            <motion.div
              key="restaurants"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <div className="lg:col-span-3 mb-4">
                <h2 className="font-serif text-4xl font-bold mb-2">Bicolano Flavors</h2>
                <p className="font-serif italic text-gray-600">Experience the unique blend of spice and creamy coconut.</p>
              </div>
              {RESTAURANTS.map((item) => (
                <div key={item.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-4 left-4 right-4 bg-forest-green/90 backdrop-blur-md px-4 py-2 rounded-2xl text-white">
                      <p className="text-[10px] uppercase font-bold tracking-widest text-white/80">Specialty</p>
                      <p className="font-serif font-bold italic">{item.specialty}</p>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-2 text-gray-500 text-xs mb-2 font-serif italic">
                      <MapPin className="w-3 h-3" />
                      {item.location}
                    </div>
                    <h3 className="font-serif text-2xl font-bold mb-3 group-hover:text-forest-green transition-colors">{item.name}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed font-serif">{item.description}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'planner' && (
            <motion.div
              key="planner"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-4xl mx-auto"
            >
              <div className="text-center mb-12">
                <h2 className="font-serif text-4xl font-bold mb-4">Smart Itinerary Planner</h2>
                <p className="font-serif italic text-gray-600">Let our AI guide you. Tell us what you love, and we'll handle the rest.</p>
              </div>

              <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl mb-12">
                <div className="relative">
                  <textarea
                    value={plannerInput}
                    onChange={(e) => setPlannerInput(e.target.value)}
                    placeholder="e.g., I love spicy food, colonial churches, and photography. I'm visiting next weekend."
                    className="w-full h-32 p-6 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-forest-green transition-all resize-none text-gray-800 placeholder:text-gray-400 font-serif italic"
                  />
                  <div className="absolute bottom-4 right-4 text-[10px] uppercase tracking-widest font-bold text-gray-400 flex items-center gap-1 font-sans">
                    <Sparkles className="w-3 h-3 text-leaf-green" /> Powered by Gemini
                  </div>
                </div>
                <button
                  onClick={handlePlanItinerary}
                  disabled={isPlanning || !plannerInput.trim()}
                  className="w-full mt-6 py-4 bg-forest-green hover:bg-leaf-green text-white font-serif font-bold italic rounded-2xl transition-all shadow-lg shadow-forest-green/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isPlanning ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Crafting your perfect day...
                    </>
                  ) : (
                    'Generate Itinerary'
                  )}
                </button>
              </div>

              {plannedItinerary && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="font-serif text-2xl font-bold flex items-center gap-3 italic">
                      <span className="bg-forest-green/10 text-forest-green p-2 rounded-xl">
                        <Calendar className="w-6 h-6" />
                      </span>
                      {plannedItinerary.name}
                    </h3>
                  </div>
                  
                  <div className="relative border-l-2 border-dashed border-gray-200 ml-4 pl-8 space-y-12">
                    {plannedItinerary.items.map((item, idx) => (
                      <div key={item.id} className="relative">
                        <div className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-forest-green ring-4 ring-white shadow-sm" />
                        <span className="text-xs font-bold text-forest-green uppercase tracking-wider bg-forest-green/5 px-3 py-1 rounded-full mb-3 inline-block font-sans">
                          {item.time}
                        </span>
                        <h4 className="font-serif text-xl font-bold mb-1 italic">{item.activity}</h4>
                        <div className="flex items-center gap-2 text-gray-500 text-sm font-serif italic">
                          <MapPin className="w-4 h-4" />
                          {item.location}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
              
              {!plannedItinerary && !isPlanning && (
                <div className="text-center py-12 border-2 border-dashed border-gray-100 rounded-[2rem]">
                  <p className="text-gray-400 font-serif italic text-lg">Your custom itinerary will appear here.</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 pt-20 pb-10 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="md:col-span-2">
              <h2 className="font-serif text-4xl font-bold italic mb-6">LEGAZPI <span className="text-leaf-green">EXPLORE</span></h2>
              <p className="font-serif italic text-gray-400 max-w-sm leading-relaxed">
                Your ultimate companion for exploring the soul of Bicol. 
                Experience the magic of Mayon and the warmth of Filipino hospitality.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-white/50">Explore</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-volcano-orange transition-colors">Mayon Volcano</a></li>
                <li><a href="#" className="hover:text-volcano-orange transition-colors">Cagsawa Ruins</a></li>
                <li><a href="#" className="hover:text-volcano-orange transition-colors">Sumlang Lake</a></li>
                <li><a href="#" className="hover:text-volcano-orange transition-colors">Daraga Church</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-white/50">Practical</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-volcano-orange transition-colors">How to get here</a></li>
                <li><a href="#" className="hover:text-volcano-orange transition-colors">Best time to visit</a></li>
                <li><a href="#" className="hover:text-volcano-orange transition-colors">Travel tips</a></li>
                <li><a href="#" className="hover:text-volcano-orange transition-colors">Local emergency</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-500 text-sm">© 2026 Visit Legazpi. All rights reserved.</p>
            <div className="flex gap-8 text-gray-500 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
