
import { useState, useEffect, useCallback } from 'react';
import { Cloud, Sun, CloudRain, Wind, Thermometer, MapPin, Search, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WeatherData {
  city: string;
  temp: number;
  condition: string;
  windSpeed: number;
  lowTemp: number;
}

const DEFAULT_CITIES = ["Varanasi", "Manali", "Hampi", "Munnar", "Goa"];

export default function WeatherWidget() {
  const [searchQuery, setSearchQuery] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);

  const fetchWeather = useCallback(async (cityName: string) => {
    setLoading(true);
    setError(null);
    try {
      // 1. Geocoding to get lat/long
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`);
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("Location not found. Try another city.");
      }

      const { latitude, longitude, name } = geoData.results[0];

      // 2. Fetch weather using lat/long
      const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_min&timezone=auto`);
      const weatherData = await weatherRes.json();

      const current = weatherData.current_weather;
      const daily = weatherData.daily;

      // Map WMO Weather codes to readable strings
      const getCondition = (code: number) => {
        if (code === 0) return "Clear Sky";
        if (code <= 3) return "Partly Cloudy";
        if (code <= 48) return "Foggy";
        if (code <= 67) return "Rainy";
        if (code <= 77) return "Snowy";
        if (code <= 99) return "Thunderstorm";
        return "Cloudy";
      };

      setWeather({
        city: name,
        temp: Math.round(current.temperature),
        condition: getCondition(current.weathercode),
        windSpeed: current.windspeed,
        lowTemp: Math.round(daily.temperature_2m_min[0])
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch weather");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWeather(DEFAULT_CITIES[currentIdx]);
  }, [currentIdx, fetchWeather]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      fetchWeather(searchQuery);
    }
  };

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1">
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.4em] text-accent block mb-4">Real-time Insights</span>
          <h2 className="font-serif text-5xl font-bold mb-8 text-white italic">Know before you <span className="text-accent underline decoration-accent/30 underline-offset-8">Ghumo</span></h2>
          <p className="font-sans text-white/40 leading-relaxed max-w-lg text-sm italic mb-12">
            Stay ahead of the weather. Our real-time insights ensure you pack just what you need, 
            whether it's an umbrella for Munnar's mist or a jacket for Himalayan snow.
          </p>

          <form onSubmit={handleSearch} className="relative max-w-md group mb-12">
            <input
              type="text"
              placeholder="Search city (e.g. Kedarnath, Udaipur)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-8 py-5 bg-white/5 border border-white/10 rounded-full text-white outline-none focus:border-accent transition-all italic text-sm placeholder:text-white/20"
            />
            <button 
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-accent text-black rounded-full flex items-center justify-center hover:scale-105 transition-all shadow-lg shadow-accent/20"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
          
          <div className="grid grid-cols-2 gap-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-accent ring-1 ring-white/10">
                <Thermometer className="w-6 h-6" />
              </div>
              <div>
                <p className="font-serif text-xl font-bold text-white italic">Smart Forecast</p>
                <p className="text-[10px] text-white/20 font-sans font-bold uppercase tracking-widest">Hourly accuracy</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-blue-400 ring-1 ring-white/10">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="font-serif text-xl font-bold text-white italic">Local Tips</p>
                <p className="text-[10px] text-white/20 font-sans font-bold uppercase tracking-widest">Travel advisories</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full max-w-md">
          <AnimatePresence mode="wait">
            <motion.div 
              key={weather?.city || 'loading'}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              className="glass-panel p-10 rounded-[60px] text-white shadow-2xl relative overflow-hidden group border-white/10 min-h-[460px] flex flex-col justify-between"
            >
              {/* Background elements */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-accent/10 blur-[100px]" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-500/5 blur-[100px]" />

              {loading ? (
                <div className="flex-1 flex flex-col items-center justify-center gap-4 relative z-10">
                  <Loader2 className="w-12 h-12 text-accent animate-spin" />
                  <p className="font-sans text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">Calling the clouds...</p>
                </div>
              ) : error ? (
                <div className="flex-1 flex flex-col items-center justify-center gap-6 text-center relative z-10">
                   <div className="w-16 h-16 bg-red-500/10 rounded-3xl flex items-center justify-center border border-red-500/20">
                      <CloudRain className="w-8 h-8 text-red-500" />
                   </div>
                   <div>
                     <h3 className="font-serif text-2xl font-bold mb-2">Oops!</h3>
                     <p className="text-white/40 italic text-sm">{error}</p>
                   </div>
                   <button 
                    onClick={() => setCurrentIdx(prev => (prev + 1) % DEFAULT_CITIES.length)}
                    className="px-6 py-2 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest hover:border-accent transition-all"
                   >
                     Try Default City
                   </button>
                </div>
              ) : weather ? (
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-16">
                    <div>
                      <h3 className="font-serif text-4xl font-bold mb-2 italic">{weather.city}</h3>
                      <p className="text-white/20 uppercase tracking-widest text-[10px] font-bold">Current Conditions</p>
                    </div>
                    <div className="text-right">
                      <p className="font-serif text-6xl font-bold leading-none text-accent">{weather.temp}°</p>
                      <p className="text-white/20 uppercase tracking-widest text-[10px] font-bold mt-2">Celsius</p>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col items-center justify-center mb-12">
                    {weather.temp > 25 ? <Sun className="w-24 h-24 text-accent drop-shadow-glow" /> : <Cloud className="w-24 h-24 text-white/40" />}
                    <h4 className="font-serif text-2xl mt-6 italic">{weather.condition}</h4>
                  </div>

                  <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-8">
                    <div className="text-center">
                      <Cloud className="w-5 h-5 mx-auto mb-2 text-white/40" />
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-40">{weather.condition.split(' ')[0]}</p>
                    </div>
                    <div className="text-center border-x border-white/5">
                      <Wind className="w-5 h-5 mx-auto mb-2 text-white/40" />
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-40">{Math.round(weather.windSpeed)} km/h</p>
                    </div>
                    <div className="text-center">
                      <Thermometer className="w-5 h-5 mx-auto mb-2 text-white/40" />
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-40">Min {weather.lowTemp}°</p>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => setCurrentIdx(prev => (prev + 1) % DEFAULT_CITIES.length)}
                    className="w-full mt-10 py-4 bg-white/5 hover:bg-white/10 rounded-full font-bold uppercase tracking-widest text-[10px] transition-all border border-white/10"
                  >
                    Next Default City
                  </button>
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
