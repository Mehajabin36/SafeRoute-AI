import React, { useState } from 'react';
import { 
  MapPin, 
  Navigation, 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  Info, 
  ArrowRight, 
  Search, 
  Loader2,
  Map as MapIcon,
  TrafficCone,
  Lightbulb,
  Zap,
  AlertCircle,
  CloudRain,
  Moon,
  Home,
  LayoutDashboard,
  Leaf,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { analyzeRoute } from './services/geminiService';
import { RouteAnalysis, RouteInput } from './types';
import { cn } from './lib/utils';

export default function App() {
  const [input, setInput] = useState<RouteInput>({
    source: '',
    destination: '',
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }),
    routeType: 'Auto',
    trafficLevel: 'Auto'
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RouteAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('planner');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [isPreemptionActive, setIsPreemptionActive] = useState(false);
  const [isSignalOptimizing, setIsSignalOptimizing] = useState(true);
  const [signalAnalysis, setSignalAnalysis] = useState({
    intersection: 'MG Road x Broadway',
    density: 85,
    status: 'Optimizing',
    adjustment: '+12s Green Phase'
  });
  const [toast, setToast] = useState<string | null>(null);
  const [safetyProtocols, setSafetyProtocols] = useState([
    { id: 'location', label: 'Share Live Location', active: true, desc: 'Real-time tracking for services' },
    { id: 'notify', label: 'Auto-Notify Contacts', active: false, desc: 'Alert your trusted circle' },
    { id: 'record', label: 'Record Audio/Video', active: false, desc: 'Secure evidence capture' },
    { id: 'flashlight', label: 'Flashlight SOS', active: false, desc: 'Visual distress signal' },
  ]);

  const toggleProtocol = (id: string) => {
    setSafetyProtocols(prev => prev.map(p => p.id === id ? { ...p, active: !p.active } : p));
  };

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.source || !input.destination) return;

    setLoading(true);
    setError(null);
    try {
      const analysis = await analyzeRoute(input);
      setResult(analysis);
    } catch (err) {
      setError('Failed to analyze route. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'planner', label: 'Route Planner', icon: Navigation },
    { id: 'traffic', label: 'Traffic Intelligence', icon: TrafficCone },
    { id: 'emergency', label: 'Emergency Mode', icon: AlertTriangle },
    { id: 'sustainability', label: 'Sustainability', icon: Leaf },
  ];

  return (
    <div className="min-h-screen flex bg-[#0A0B10] text-slate-100 font-sans">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-72 border-r border-slate-800/50 bg-[#0E1016] sticky top-0 h-screen">
        <div className="p-8">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-500/20">
              <Navigation className="w-6 h-6 text-white" />
            </div>
            <h1 className="font-display font-bold text-2xl tracking-tight">
              SafeRoute <span className="text-blue-500">AI</span>
            </h1>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all group",
                activeTab === item.id 
                  ? "bg-blue-600/10 text-blue-400 border border-blue-500/20" 
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 transition-transform group-hover:scale-110",
                activeTab === item.id ? "text-blue-400" : "text-slate-500"
              )} />
              <span className="font-semibold text-sm tracking-wide">{item.label}</span>
              {activeTab === item.id && (
                <motion.div 
                  layoutId="active-nav"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-800/50 space-y-4">
          <button 
            onClick={() => showToast('Sign out successful!')}
            className="w-full flex items-center gap-4 px-4 py-3 text-red-400/80 hover:text-red-400 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-semibold text-sm">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-72 bg-[#0E1016] z-50 lg:hidden flex flex-col border-r border-slate-800"
            >
              <div className="p-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-600 p-2 rounded-xl">
                    <Navigation className="w-6 h-6 text-white" />
                  </div>
                  <h1 className="font-display font-bold text-2xl tracking-tight">SafeRoute AI</h1>
                </div>
                <button onClick={() => setIsSidebarOpen(false)}>
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>
              <nav className="flex-1 px-4 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsSidebarOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all",
                      activeTab === item.id 
                        ? "bg-blue-600/10 text-blue-400 border border-blue-500/20" 
                        : "text-slate-400 hover:bg-slate-800/50"
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-semibold">{item.label}</span>
                  </button>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-20 border-b border-slate-800/50 bg-[#0A0B10]/80 backdrop-blur-md flex items-center justify-between px-6 sm:px-10 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-slate-800 rounded-xl transition-colors"
            >
              <Menu className="w-6 h-6 text-slate-200" />
            </button>
            <h2 className="text-xl font-display font-bold text-slate-100 hidden sm:block">
              {navItems.find(i => i.id === activeTab)?.label}
            </h2>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">System Live</span>
            </div>
            <button 
              onClick={() => showToast('No new notifications')}
              className="p-2.5 hover:bg-slate-800 rounded-xl transition-colors relative"
            >
              <Bell className="w-5 h-5 text-slate-400" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-blue-500 rounded-full border-2 border-[#0A0B10]" />
            </button>
            <div 
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 p-[1px] cursor-pointer"
            >
              <div className="w-full h-full rounded-[9px] bg-[#0A0B10] flex items-center justify-center overflow-hidden">
                <User className="w-5 h-5 text-slate-400" />
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 sm:p-10">
          <div className="max-w-5xl mx-auto space-y-10">
            {activeTab === 'planner' ? (
              <>
                {/* Hero Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 py-4">
                  <div className="space-y-4">
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20"
                    >
                      <Zap className="w-3 h-3 text-blue-400" />
                      <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Next-Gen Mobility</span>
                    </motion.div>
                    <h1 className="text-5xl sm:text-7xl font-display font-black tracking-tight leading-[0.9] text-white">
                      Intelligent <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-600">Route Planner.</span>
                    </h1>
                    <p className="text-slate-400 text-lg max-w-xl leading-relaxed font-medium">
                      SafeRoute AI analyzes real-time safety data, lighting conditions, and traffic patterns to ensure your journey is as secure as it is fast.
                    </p>
                    
                    {/* Beginner Friendly "How it works" */}
                    <div className="flex flex-wrap gap-6 pt-4">
                      {[
                        { icon: MapPin, label: "1. Enter Route", desc: "Start & end points" },
                        { icon: Zap, label: "2. AI Analysis", desc: "Safety & traffic check" },
                        { icon: ShieldCheck, label: "3. Travel Safe", desc: "Optimized path" },
                      ].map((step, i) => (
                        <div key={i} className="flex items-center gap-3 group cursor-help">
                          <div className="w-10 h-10 rounded-xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center group-hover:bg-blue-600/20 group-hover:border-blue-500/30 transition-all">
                            <step.icon className="w-5 h-5 text-slate-400 group-hover:text-blue-400" />
                          </div>
                          <div>
                            <p className="text-xs font-black text-slate-200 uppercase tracking-wider">{step.label}</p>
                            <p className="text-[10px] text-slate-500 font-bold">{step.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-4 bg-white/5 backdrop-blur-xl p-4 rounded-[2rem] border border-white/10 shadow-2xl"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div className="pr-4">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">AI Optimization</p>
                      <p className="text-sm font-bold text-slate-100">Active & Learning</p>
                    </div>
                  </motion.div>
                </div>

                {/* Search Form */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                  <div className="lg:col-span-1 space-y-6">
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-white/5 backdrop-blur-2xl rounded-[2.5rem] p-8 sm:p-10 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden group"
                    >
                      <div className="absolute -top-20 -right-20 w-60 h-60 bg-blue-600/10 rounded-full blur-[100px] group-hover:bg-blue-600/20 transition-all duration-700" />
                      <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-purple-600/10 rounded-full blur-[100px] group-hover:bg-purple-600/20 transition-all duration-700" />
                      
                      <form onSubmit={handleSearch} className="space-y-8 relative z-10">
                        <div className="space-y-6">
                          <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1 flex items-center gap-2">
                              <MapPin className="w-3 h-3" /> Starting Point
                            </label>
                            <div className="relative group">
                              <input 
                                type="text" 
                                placeholder="e.g. Kochi"
                                className="w-full pl-6 pr-4 py-5 bg-white/5 border border-white/10 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none font-bold text-slate-100 placeholder:text-slate-600"
                                value={input.source}
                                onChange={e => setInput({...input, source: e.target.value})}
                                required
                              />
                            </div>
                          </div>

                          <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1 flex items-center gap-2">
                              <Navigation className="w-3 h-3" /> Destination
                            </label>
                            <div className="relative group">
                              <input 
                                type="text" 
                                placeholder="e.g. Trivandrum"
                                className="w-full pl-6 pr-4 py-5 bg-white/5 border border-white/10 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none font-bold text-slate-100 placeholder:text-slate-600"
                                value={input.destination}
                                onChange={e => setInput({...input, destination: e.target.value})}
                                required
                              />
                            </div>
                          </div>

                          <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1 flex items-center gap-2">
                              <Clock className="w-3 h-3" /> Departure Time (AM/PM)
                            </label>
                            <div className="relative group">
                              <input 
                                type="text" 
                                placeholder="e.g. 09:00 AM"
                                className="w-full pl-6 pr-4 py-5 bg-white/5 border border-white/10 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none font-bold text-slate-100 placeholder:text-slate-600"
                                value={input.time}
                                onChange={e => setInput({...input, time: e.target.value})}
                                required
                              />
                            </div>
                          </div>

                          <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1 flex items-center gap-2">
                              <LayoutDashboard className="w-3 h-3" /> Route Context
                            </label>
                            <div className="flex gap-2 p-1.5 bg-white/5 border border-white/10 rounded-2xl">
                              {(['Auto', 'Highway', 'Urban'] as const).map((type) => (
                                <button
                                  key={type}
                                  type="button"
                                  onClick={() => setInput({ ...input, routeType: type })}
                                  className={cn(
                                    "flex-1 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all",
                                    input.routeType === type 
                                      ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-900/40" 
                                      : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
                                  )}
                                >
                                  {type}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1 flex items-center gap-2">
                              <TrafficCone className="w-3 h-3" /> Traffic Context
                            </label>
                            <div className="flex gap-2 p-1.5 bg-white/5 border border-white/10 rounded-2xl">
                              {(['Auto', 'Low', 'High'] as const).map((level) => (
                                <button
                                  key={level}
                                  type="button"
                                  onClick={() => setInput({ ...input, trafficLevel: level })}
                                  className={cn(
                                    "flex-1 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all",
                                    input.trafficLevel === level 
                                      ? "bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg shadow-orange-900/40" 
                                      : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
                                  )}
                                >
                                  {level}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        <button 
                          type="submit"
                          disabled={loading}
                          className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-[length:200%_100%] hover:bg-[100%_0] active:scale-[0.98] text-white font-black text-sm uppercase tracking-[0.2em] py-6 rounded-2xl transition-all duration-500 shadow-2xl shadow-blue-900/30 flex items-center justify-center gap-4 disabled:opacity-70 disabled:cursor-not-allowed group"
                        >
                          {loading ? (
                            <>
                              <Loader2 className="w-6 h-6 animate-spin" />
                              Calculating...
                            </>
                          ) : (
                            <>
                              <Search className="w-5 h-5 group-hover:scale-125 transition-transform" />
                              Analyze Route
                            </>
                          )}
                        </button>
                      </form>
                    </motion.div>
                  </div>

                  <div className="lg:col-span-2">
                    <AnimatePresence mode="wait">
                      {error && (
                        <motion.div 
                          key="error"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="bg-red-500/10 border border-red-500/20 text-red-400 p-5 rounded-2xl text-sm flex items-start gap-3 mb-6"
                        >
                          <AlertTriangle className="w-5 h-5 shrink-0" />
                          <p>{error}</p>
                        </motion.div>
                      )}

                      {loading ? (
                        <motion.div 
                          key="loading"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="h-full min-h-[500px] bg-white/5 backdrop-blur-2xl rounded-[3rem] border border-white/10 flex items-center justify-center relative overflow-hidden shadow-2xl shadow-blue-500/10"
                        >
                          {/* Immersive Loading Background */}
                          <div className="absolute inset-0 pointer-events-none">
                            <motion.div 
                              animate={{ 
                                scale: [1, 1.2, 1],
                                opacity: [0.1, 0.2, 0.1]
                              }}
                              transition={{ duration: 4, repeat: Infinity }}
                              className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600 rounded-full blur-[120px]"
                            />
                            <motion.div 
                              animate={{ 
                                scale: [1.2, 1, 1.2],
                                opacity: [0.1, 0.2, 0.1]
                              }}
                              transition={{ duration: 5, repeat: Infinity }}
                              className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-[120px]"
                            />
                          </div>

                          <div className="flex flex-col items-center gap-10 relative z-10">
                            <div className="relative">
                              <motion.div 
                                animate={{ rotate: 360 }}
                                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                className="w-40 h-40 rounded-full border-2 border-dashed border-blue-500/30"
                              />
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-blue-500/40 relative overflow-hidden group">
                                  <motion.div 
                                    animate={{ y: [-20, 20, -20] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                  >
                                    <ShieldCheck className="w-12 h-12 text-white" />
                                  </motion.div>
                                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform" />
                                </div>
                              </div>
                            </div>
                            
                            <div className="space-y-4 text-center">
                              <motion.p 
                                animate={{ opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="text-3xl font-display font-black text-white tracking-tight"
                              >
                                AI Safety Engine <br />
                                <span className="text-blue-400">Analyzing Route...</span>
                              </motion.p>
                              <div className="flex flex-col gap-2 max-w-[300px] mx-auto">
                                {[
                                  "Scanning traffic density...",
                                  "Evaluating street lighting...",
                                  "Checking road conditions...",
                                  "Optimizing for safety..."
                                ].map((text, i) => (
                                  <motion.div 
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.5 }}
                                    className="flex items-center gap-3 text-slate-500 text-xs font-bold uppercase tracking-widest"
                                  >
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                    {text}
                                  </motion.div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ) : result ? (
                        <motion.div 
                          key="results"
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ type: "spring", damping: 20, stiffness: 100 }}
                          className="space-y-12"
                        >
                          {/* Section 1: Route Planner */}
                          <section className="space-y-6">
                            <div className="flex items-center gap-3 mb-2">
                              <div className="w-10 h-10 rounded-2xl bg-blue-600/20 flex items-center justify-center text-blue-400 font-black text-sm border border-blue-500/20 shadow-lg shadow-blue-500/10">01</div>
                              <h2 className="text-sm font-black uppercase tracking-[0.3em] text-slate-400">Optimized Route</h2>
                            </div>
                            
                            <div className="grid grid-cols-1 gap-6">
                              <motion.div 
                                whileHover={{ y: -5 }}
                                className="bg-white/5 backdrop-blur-2xl rounded-[2.5rem] p-10 border border-white/10 hover:border-blue-500/40 transition-all group relative overflow-hidden shadow-2xl"
                              >
                                <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] group-hover:bg-blue-600/10 transition-all duration-700" />
                                
                                <div className="relative z-10">
                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 mb-10">
                                    <div className="flex items-center gap-5">
                                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl flex items-center justify-center shadow-xl shadow-blue-500/20">
                                        <Navigation className="w-8 h-8 text-white" />
                                      </div>
                                      <div>
                                        <h3 className="text-3xl font-display font-black text-white leading-tight tracking-tight">{result.bestRoute.name}</h3>
                                        <p className="text-slate-400 font-medium mt-1">{result.bestRoute.description}</p>
                                      </div>
                                    </div>
                                    <div className="flex gap-4">
                                      <div className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Distance</p>
                                        <p className="text-xl font-display font-black text-white">{result.bestRoute.distance}</p>
                                      </div>
                                      <div className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Duration</p>
                                        <p className="text-xl font-display font-black text-white">{result.bestRoute.duration}</p>
                                      </div>
                                    </div>
                                  </div>
                                  
                                  {result.travelAdvisory && (
                                    <div className={cn(
                                      "rounded-3xl p-6 border flex items-center gap-6 transition-all shadow-lg",
                                      result.travelAdvisory.severity === 'Critical' ? "bg-red-500/10 border-red-500/30" :
                                      result.travelAdvisory.severity === 'High' ? "bg-orange-500/10 border-orange-500/30" :
                                      "bg-blue-500/10 border-blue-500/30"
                                    )}>
                                      <div className={cn(
                                        "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg",
                                        result.travelAdvisory.severity === 'Critical' ? "bg-red-500 text-white" :
                                        result.travelAdvisory.severity === 'High' ? "bg-orange-500 text-white" :
                                        "bg-blue-500 text-white"
                                      )}>
                                        <AlertCircle className="w-6 h-6" />
                                      </div>
                                      <div className="space-y-1">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Travel Advisory</p>
                                        <p className="text-base font-bold text-white leading-tight">{result.travelAdvisory.message}</p>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </motion.div>
                            </div>
                          </section>

                          {/* Section 2: Safety Analysis */}
                          <section className="space-y-6">
                            <div className="flex items-center gap-3 mb-2">
                              <div className="w-10 h-10 rounded-2xl bg-purple-600/20 flex items-center justify-center text-purple-400 font-black text-sm border border-purple-500/20 shadow-lg shadow-purple-500/10">02</div>
                              <h2 className="text-sm font-black uppercase tracking-[0.3em] text-slate-400">Safety Analysis</h2>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                              <motion.div 
                                whileHover={{ scale: 1.02 }}
                                className="lg:col-span-1 bg-white/5 backdrop-blur-2xl rounded-[2.5rem] p-10 border border-white/10 flex flex-col items-center justify-center text-center space-y-8 shadow-2xl"
                              >
                                <div className="relative w-40 h-40">
                                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="6" className="text-white/5" />
                                    <motion.circle 
                                      cx="50" cy="50" r="45" fill="none" stroke="url(#purple-gradient)" strokeWidth="8" 
                                      strokeDasharray="282.7"
                                      initial={{ strokeDashoffset: 282.7 }}
                                      animate={{ strokeDashoffset: 282.7 - (282.7 * result.safetyScore.score) / 10 }}
                                      transition={{ duration: 2, ease: "easeOut" }}
                                      strokeLinecap="round"
                                    />
                                    <defs>
                                      <linearGradient id="purple-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#A855F7" />
                                        <stop offset="100%" stopColor="#6366F1" />
                                      </linearGradient>
                                    </defs>
                                  </svg>
                                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-5xl font-display font-black text-white tracking-tighter">{result.safetyScore.score}</span>
                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mt-1">Safety Index</span>
                                  </div>
                                </div>
                                <div className="space-y-4">
                                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20">
                                    <div className={cn(
                                      "w-2 h-2 rounded-full",
                                      result.safetyScore.riskLevel === 'Low' ? "bg-green-500" :
                                      result.safetyScore.riskLevel === 'Medium' ? "bg-orange-500" :
                                      "bg-red-500"
                                    )} />
                                    <span className="text-xs font-black text-purple-300 uppercase tracking-widest">{result.safetyScore.riskLevel} Risk</span>
                                  </div>
                                  <div className="flex flex-wrap justify-center gap-2">
                                    {result.safetyScore.factors.map((f, i) => (
                                      <span key={i} className="text-[9px] font-black uppercase px-3 py-1.5 rounded-xl bg-white/5 text-slate-400 border border-white/5">{f}</span>
                                    ))}
                                  </div>
                                </div>
                              </motion.div>

                              <div className="lg:col-span-2 space-y-8">
                                <motion.div 
                                  whileHover={{ y: -5 }}
                                  className="bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 rounded-[2.5rem] p-10 text-white relative overflow-hidden group shadow-2xl shadow-purple-900/20"
                                >
                                  <div className="relative z-10 space-y-6">
                                    <div className="flex items-center gap-4">
                                      <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                                        <Info className="w-6 h-6 text-white" />
                                      </div>
                                      <h4 className="text-[10px] font-black text-purple-100 uppercase tracking-[0.3em]">AI Safety Synthesis</h4>
                                    </div>
                                    <div className="prose prose-sm prose-invert max-w-none text-purple-50 leading-relaxed text-lg font-medium">
                                      <ReactMarkdown>{result.aiExplanation}</ReactMarkdown>
                                    </div>
                                  </div>
                                  <ShieldCheck className="absolute -bottom-10 -right-10 w-64 h-64 text-white/5 -rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
                                </motion.div>

                                <div className="bg-white/5 backdrop-blur-2xl rounded-[2.5rem] p-10 border border-white/10 shadow-2xl">
                                  <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
                                    <Lightbulb className="w-5 h-5 text-yellow-400" />
                                    Proactive Safety Tips
                                  </h4>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {result.safetyTips.map((tip, i) => (
                                      <motion.div 
                                        key={i} 
                                        whileHover={{ scale: 1.02 }}
                                        className="flex items-start gap-4 p-5 rounded-3xl bg-white/5 border border-white/5 hover:border-purple-500/30 transition-all group"
                                      >
                                        <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center text-xs font-black shrink-0 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                                          {i + 1}
                                        </div>
                                        <p className="text-sm text-slate-300 font-bold leading-snug">{tip}</p>
                                      </motion.div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </section>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="features"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                        >
                          <div className="p-8 bg-[#0E1016] rounded-[2.5rem] border border-slate-800/50 shadow-sm hover:shadow-xl hover:border-blue-500/20 transition-all space-y-6 group">
                            <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                              <ShieldCheck className="w-7 h-7 text-green-400" />
                            </div>
                            <div className="space-y-2">
                              <h3 className="text-xl font-display font-bold text-slate-100">Safety First</h3>
                              <p className="text-sm text-slate-500 leading-relaxed">We prioritize well-lit streets and areas with high pedestrian activity for your peace of mind.</p>
                            </div>
                          </div>
                          <div className="p-8 bg-[#0E1016] rounded-[2.5rem] border border-slate-800/50 shadow-sm hover:shadow-xl hover:border-blue-500/20 transition-all space-y-6 group">
                            <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                              <TrafficCone className="w-7 h-7 text-blue-400" />
                            </div>
                            <div className="space-y-2">
                              <h3 className="text-xl font-display font-bold text-slate-100">Live Traffic</h3>
                              <p className="text-sm text-slate-500 leading-relaxed">Real-time congestion analysis to ensure you're never stuck in a risky or isolated spot.</p>
                            </div>
                          </div>
                          <div className="p-8 bg-[#0E1016] rounded-[2.5rem] border border-slate-800/50 shadow-sm hover:shadow-xl hover:border-blue-500/20 transition-all space-y-6 group sm:col-span-2">
                            <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Zap className="w-7 h-7 text-purple-400" />
                            </div>
                            <div className="space-y-2">
                              <h3 className="text-xl font-display font-bold text-slate-100">AI Insights</h3>
                              <p className="text-sm text-slate-500 leading-relaxed">Get human-like advice on why a specific route is your best choice based on current data.</p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </>
            ) : activeTab === 'home' ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-12"
              >
                <div className="space-y-4">
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20"
                  >
                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Active Dashboard</span>
                  </motion.div>
                  <h1 className="text-5xl sm:text-7xl font-display font-black tracking-tight leading-[0.9] text-white">
                    Welcome back, <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-600">Traveler.</span>
                  </h1>
                  <p className="text-slate-400 text-lg max-w-xl leading-relaxed font-medium">
                    Your safety dashboard is up to date. Here's your mobility overview for today.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { icon: ShieldCheck, value: '12', label: 'Safe Journeys', desc: "Avoided 4 high-risk zones.", color: 'green' },
                    { icon: Navigation, value: '142km', label: 'Distance Optimized', desc: "Saved 24 mins on average.", color: 'blue' },
                    { icon: Zap, value: '9.2', label: 'Avg Safety Score', desc: "15% safer than last month.", color: 'purple' },
                  ].map((stat, i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ y: -5 }}
                      className="bg-white/5 backdrop-blur-2xl rounded-[2.5rem] p-8 border border-white/10 space-y-6 group relative overflow-hidden shadow-2xl"
                    >
                      <div className={cn(
                        "absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[60px] transition-all duration-700 opacity-20 group-hover:opacity-40",
                        stat.color === 'green' ? "bg-green-500" : stat.color === 'blue' ? "bg-blue-500" : "bg-purple-500"
                      )} />
                      
                      <div className={cn(
                        "w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110",
                        stat.color === 'green' ? "bg-green-500/10 text-green-400" : 
                        stat.color === 'blue' ? "bg-blue-500/10 text-blue-400" : 
                        "bg-purple-500/10 text-purple-400"
                      )}>
                        <stat.icon className="w-7 h-7" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-4xl font-display font-black text-white tracking-tighter">{stat.value}</h3>
                        <p className="text-xs text-slate-500 font-black uppercase tracking-widest">{stat.label}</p>
                      </div>
                      <p className="text-xs text-slate-400 font-medium leading-relaxed">{stat.desc}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  <div className="bg-white/5 backdrop-blur-2xl rounded-[2.5rem] p-10 border border-white/10 space-y-8 shadow-2xl relative overflow-hidden group">
                    <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-blue-600/5 rounded-full blur-[100px] group-hover:bg-blue-600/10 transition-all duration-700" />
                    
                    <div className="flex items-center justify-between relative z-10">
                      <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-3">
                        <Clock className="w-5 h-5 text-blue-400" />
                        Recent Activity
                      </h4>
                    </div>

                    <div className="space-y-4 relative z-10">
                      {[
                        { from: input.source || 'Kochi', to: input.destination || 'Aluva', time: 'Just now', score: 9.5 },
                        { from: 'Kakkanad', to: 'Edappally', time: '5h ago', score: 8.8 },
                        { from: 'Vytilla', to: 'Fort Kochi', time: 'Yesterday', score: 9.2 },
                      ].map((trip, i) => (
                        <motion.div 
                          key={i} 
                          whileHover={{ x: 5 }}
                          className="flex items-center justify-between p-5 rounded-3xl bg-white/5 border border-white/5 hover:border-blue-500/30 transition-all group"
                        >
                          <div className="flex items-center gap-5">
                            <div className="w-12 h-12 rounded-2xl bg-slate-800/50 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors">
                              <MapPin className="w-6 h-6 text-slate-400 group-hover:text-blue-400" />
                            </div>
                            <div>
                              <p className="text-base font-bold text-slate-200">{trip.from} → {trip.to}</p>
                              <p className="text-xs text-slate-500 font-medium">{trip.time}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xl font-display font-black text-blue-400">{trip.score}</p>
                            <p className="text-[8px] text-slate-600 uppercase font-black tracking-widest">Safety Score</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <motion.div 
                    whileHover={{ y: -5 }}
                    className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 rounded-[2.5rem] p-10 border border-white/10 flex flex-col items-center justify-center text-center space-y-8 shadow-2xl relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
                    <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-[100px] group-hover:bg-white/20 transition-all duration-700" />
                    
                    <div className="w-24 h-24 bg-white/20 backdrop-blur-xl rounded-[2rem] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500">
                      <Navigation className="w-12 h-12 text-white" />
                    </div>
                    <div className="space-y-3 relative z-10">
                      <h3 className="text-3xl font-display font-black text-white leading-tight">Ready for a new journey?</h3>
                      <p className="text-blue-100/80 font-medium max-w-xs mx-auto">Start planning your next safe route with our advanced AI engine.</p>
                    </div>
                    <button 
                      onClick={() => setActiveTab('planner')}
                      className="px-10 py-5 bg-white text-blue-600 font-black text-sm uppercase tracking-[0.2em] rounded-2xl transition-all shadow-2xl shadow-blue-900/40 hover:scale-105 active:scale-95 relative z-10"
                    >
                      Open Route Planner
                    </button>
                  </motion.div>
                </div>
              </motion.div>
            ) : activeTab === 'traffic' ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-12"
              >
                <div className="space-y-4">
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20"
                  >
                    <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                    <span className="text-[10px] font-black text-orange-400 uppercase tracking-widest">Live Traffic Intelligence</span>
                  </motion.div>
                  <h1 className="text-5xl sm:text-7xl font-display font-black tracking-tight leading-[0.9] text-white">
                    Predictive <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-400 to-orange-600">Congestion.</span>
                  </h1>
                  <p className="text-slate-400 text-lg max-w-xl leading-relaxed font-medium">
                    Our AI monitors real-time urban flow to predict bottlenecks before they happen.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                  <div className="lg:col-span-2 bg-white/5 backdrop-blur-2xl rounded-[3rem] p-10 border border-white/10 space-y-8 shadow-2xl relative overflow-hidden group">
                    <div className="absolute -top-20 -right-20 w-80 h-80 bg-orange-600/5 rounded-full blur-[100px] group-hover:bg-orange-600/10 transition-all duration-700" />
                    
                    <div className="flex items-center justify-between relative z-10">
                      <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-3">
                        <LayoutDashboard className="w-5 h-5 text-orange-400" />
                        Congestion Trends (Last 24 Hours)
                      </h4>
                      <div className="flex gap-4">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-blue-500" />
                          <span className="text-[8px] font-black text-slate-500 uppercase">Low</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-orange-500" />
                          <span className="text-[8px] font-black text-slate-500 uppercase">Medium</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-red-500" />
                          <span className="text-[8px] font-black text-slate-500 uppercase">High</span>
                        </div>
                      </div>
                    </div>

                    <div className="h-[350px] w-full relative z-10">
                      <div className="flex items-end justify-between h-full gap-2 pt-10">
                        {[40, 65, 80, 95, 70, 45, 30, 25, 40, 60, 85, 90, 75, 50, 40, 35, 30, 45, 70, 90, 80, 60, 40, 30].map((val, i) => (
                          <div key={i} className="flex-1 group relative h-full flex flex-col justify-end">
                            <motion.div 
                              initial={{ height: 0 }}
                              animate={{ height: `${val}%` }}
                              transition={{ delay: i * 0.02, duration: 1 }}
                              className={cn(
                                "w-full rounded-t-xl transition-all group-hover:scale-x-110 shadow-lg",
                                val > 80 ? "bg-gradient-to-t from-red-600 to-red-400 shadow-red-900/20" : 
                                val > 50 ? "bg-gradient-to-t from-orange-600 to-orange-400 shadow-orange-900/20" : 
                                "bg-gradient-to-t from-blue-600 to-blue-400 shadow-blue-900/20"
                              )}
                            />
                            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[8px] text-slate-600 font-black uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">
                              {i}:00
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/5 backdrop-blur-2xl rounded-[3rem] p-10 border border-white/10 space-y-8 shadow-2xl relative overflow-hidden group">
                    <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-red-600/5 rounded-full blur-[100px] group-hover:bg-red-600/10 transition-all duration-700" />
                    
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
                      <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-3">
                        <AlertCircle className="w-5 h-5 text-red-500" />
                        Active Incidents
                      </h4>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => showToast('Incident reporting opened')}
                          className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-xl text-[10px] font-black text-red-400 uppercase tracking-widest transition-all"
                        >
                          Report Incident
                        </button>
                        <button 
                          onClick={() => showToast('Network report generated')}
                          className="px-4 py-2 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 rounded-xl text-[10px] font-black text-blue-400 uppercase tracking-widest transition-all"
                        >
                          View Network Report
                        </button>
                      </div>
                    </div>
                    
                    <div className="space-y-4 relative z-10">
                      {(result?.incidents || [
                        { type: 'Accident', location: `${input.source || 'NH66'} Bypass`, severity: 'High', time: '12m ago', icon: AlertTriangle },
                        { type: 'Roadwork', location: `${input.destination || 'MG Road'} Link`, severity: 'Medium', time: '45m ago', icon: TrafficCone },
                        { type: 'Congestion', location: `${input.source || 'Vytilla'} Entry`, severity: 'Low', time: 'Just now', icon: Clock },
                      ]).map((incident, i) => (
                        <motion.div 
                          key={i} 
                          whileHover={{ x: 5 }}
                          className="p-5 rounded-3xl bg-white/5 border border-white/5 hover:border-red-500/30 transition-all group"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className={cn(
                              "flex items-center gap-2 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest",
                              incident.severity === 'High' ? "bg-red-500/10 text-red-400 border border-red-500/20" :
                              incident.severity === 'Medium' ? "bg-orange-500/10 text-orange-400 border border-orange-500/20" :
                              "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                            )}>
                              <div className={cn(
                                "w-1.5 h-1.5 rounded-full",
                                incident.severity === 'High' ? "bg-red-500" :
                                incident.severity === 'Medium' ? "bg-orange-500" :
                                "bg-blue-500"
                              )} />
                              {incident.severity} Priority
                            </div>
                            <span className="text-[9px] text-slate-600 font-black uppercase tracking-widest">{incident.time}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className={cn(
                              "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                              incident.severity === 'High' ? "bg-red-500/10 text-red-400 group-hover:bg-red-500 group-hover:text-white" :
                              incident.severity === 'Medium' ? "bg-orange-500/10 text-orange-400 group-hover:bg-orange-500 group-hover:text-white" :
                              "bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white"
                            )}>
                              {incident.type === 'Accident' ? <AlertTriangle className="w-5 h-5" /> : 
                               incident.type === 'Roadwork' ? <TrafficCone className="w-5 h-5" /> : 
                               <Clock className="w-5 h-5" />}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-200">{incident.type}</p>
                              <p className="text-xs text-slate-500 font-medium">{incident.location}</p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-2xl rounded-[3rem] p-10 border border-white/10 space-y-8 shadow-2xl relative overflow-hidden group">
                  <div className="absolute -top-20 -left-20 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] group-hover:bg-blue-600/20 transition-all duration-700" />
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                    <div className="space-y-2">
                      <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-3">
                        <Zap className="w-5 h-5 text-blue-400" />
                        REAL TIME NETWORK OPTIMIZATION
                      </h4>
                      <h3 className="text-3xl font-display font-black text-white tracking-tight">Real-time Intersection Optimization</h3>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center gap-2">
                        <div className={cn("w-2 h-2 rounded-full bg-blue-500", isSignalOptimizing && "animate-pulse")} />
                        <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">
                          {isSignalOptimizing ? 'Gemini Vision Active' : 'AI Signal Control Paused'}
                        </span>
                      </div>
                      <button 
                        onClick={() => setIsSignalOptimizing(!isSignalOptimizing)}
                        className={cn(
                          "w-12 h-6 rounded-full p-1 transition-all relative",
                          isSignalOptimizing ? "bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)]" : "bg-slate-800"
                        )}
                      >
                        <motion.div 
                          animate={{ x: isSignalOptimizing ? 24 : 0 }}
                          className="w-4 h-4 rounded-full bg-white shadow-md" 
                        />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
                    <div className="lg:col-span-2 relative aspect-video rounded-[2rem] overflow-hidden border border-white/10 bg-slate-900 group/feed">
                      <img 
                        src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=1000" 
                        alt="Intersection Feed" 
                        className={cn(
                          "w-full h-full object-cover transition-all duration-700",
                          isSignalOptimizing ? "opacity-80 group-hover:scale-105" : "opacity-40 grayscale"
                        )}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                      
                      {/* Analysis Overlays */}
                      <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
                        <div className="flex justify-between items-start">
                          <div className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                            <span className="text-[10px] font-black text-white uppercase tracking-widest">Live Feed: {input.source || 'MG Road'} x {input.destination || 'Broadway'}</span>
                          </div>
                          <div className="bg-blue-600/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-blue-400/30 text-[10px] font-black text-white uppercase tracking-widest">
                            Density: {signalAnalysis.density}%
                          </div>
                        </div>
                        
                        {/* Simulated Bounding Boxes */}
                        <div className="absolute top-1/4 left-1/4 w-32 h-20 border-2 border-blue-500/50 rounded-lg flex items-start justify-start p-1">
                          <span className="bg-blue-500 text-[8px] font-black text-white px-1 rounded">Vehicle 01</span>
                        </div>
                        <div className="absolute bottom-1/3 right-1/4 w-24 h-16 border-2 border-orange-500/50 rounded-lg flex items-start justify-start p-1">
                          <span className="bg-orange-500 text-[8px] font-black text-white px-1 rounded">Vehicle 02</span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="space-y-1">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">AI Recommendation</p>
                            <p className="text-lg font-bold text-white">{signalAnalysis.adjustment}</p>
                          </div>
                          <button 
                            onClick={() => showToast('Manual override requested')}
                            className="pointer-events-auto px-6 py-2.5 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-[10px] font-black text-white uppercase tracking-widest transition-all"
                          >
                            Override
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="p-6 rounded-[2rem] bg-white/5 border border-white/5 space-y-4">
                        <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Signal Efficiency</h5>
                        <div className="flex items-end gap-2 h-24 px-2">
                          {[40, 70, 45, 90, 60, 85].map((h, i) => (
                            <div key={i} className="flex-1 bg-blue-500/20 rounded-t-lg relative group">
                              <motion.div 
                                initial={{ height: 0 }}
                                animate={{ height: `${h}%` }}
                                className="absolute bottom-0 left-0 right-0 bg-blue-500 rounded-t-lg"
                              />
                            </div>
                          ))}
                        </div>
                        <p className="text-xs text-slate-400 font-medium">Traffic throughput increased by <span className="text-blue-400 font-bold">22%</span> since AI activation.</p>
                      </div>

                      <div className="p-6 rounded-[2rem] bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/20 space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center">
                            <Lightbulb className="w-5 h-5 text-white" />
                          </div>
                          <p className="text-xs font-bold text-white leading-tight">Gemini Vision is currently analyzing 12 intersections in your area.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : activeTab === 'emergency' ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-12"
              >
                <div className="space-y-4 text-center">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20"
                  >
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-[10px] font-black text-red-400 uppercase tracking-widest">Critical Response Protocol</span>
                  </motion.div>
                  <h1 className="text-5xl sm:text-7xl font-display font-black tracking-tight leading-[0.9] text-white">
                    Emergency <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-400 to-red-600">Command.</span>
                  </h1>
                  <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed font-medium">
                    Instant assistance and critical safety protocols. Your location is being monitored with high priority.
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center py-10 relative">
                  {/* SOS Button Glow */}
                  <motion.div 
                    animate={{ 
                      scale: [1, 1.5, 1],
                      opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute w-96 h-96 bg-red-600 rounded-full blur-[100px] pointer-events-none"
                  />
                  
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-72 h-72 rounded-full bg-gradient-to-br from-red-600 to-red-800 shadow-[0_0_80px_rgba(220,38,38,0.6)] flex flex-col items-center justify-center gap-6 group relative overflow-hidden border-8 border-white/10 active:border-white/30 transition-all"
                  >
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <AlertTriangle className="w-24 h-24 text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]" />
                    </motion.div>
                    <div className="text-center relative z-10">
                      <span className="text-5xl font-display font-black text-white uppercase tracking-widest block">SOS</span>
                      <span className="text-[10px] font-black text-red-100/60 uppercase tracking-[0.3em] mt-2 block">Hold to Activate</span>
                    </div>
                  </motion.button>
                  <p className="mt-12 text-slate-500 font-bold uppercase tracking-widest text-xs animate-pulse">Press and hold for 3 seconds to trigger emergency services</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="bg-white/5 backdrop-blur-2xl rounded-[3rem] p-10 border border-white/10 space-y-8 shadow-2xl relative overflow-hidden group">
                    <div className="absolute -top-20 -right-20 w-60 h-60 bg-red-600/5 rounded-full blur-[100px] group-hover:bg-red-600/10 transition-all duration-700" />
                    
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-3 relative z-10">
                      <ShieldCheck className="w-5 h-5 text-red-400" />
                      Emergency Contacts
                    </h4>
                    
                    <div className="space-y-4 relative z-10">
                      {[
                        { name: 'Police Assistance', number: '100', icon: ShieldCheck, color: 'blue' },
                        { name: 'Ambulance', number: '102', icon: Zap, color: 'orange' },
                        { name: 'Fire Department', number: '101', icon: AlertTriangle, color: 'red' },
                      ].map((contact, i) => (
                        <motion.div 
                          key={i} 
                          whileHover={{ x: 5 }}
                          className="flex items-center justify-between p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-red-500/30 transition-all group"
                        >
                          <div className="flex items-center gap-5">
                            <div className={cn(
                              "w-12 h-12 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110",
                              contact.color === 'blue' ? "bg-blue-500/10 text-blue-400" :
                              contact.color === 'orange' ? "bg-orange-500/10 text-orange-400" :
                              "bg-red-500/10 text-red-400"
                            )}>
                              <contact.icon className="w-6 h-6" />
                            </div>
                            <div>
                              <p className="text-base font-bold text-slate-200">{contact.name}</p>
                              <p className="text-xs text-slate-500 font-medium">Emergency Line</p>
                            </div>
                          </div>
                          <button className="px-6 py-3 bg-white/5 hover:bg-red-600 text-slate-300 hover:text-white font-black text-sm rounded-xl transition-all border border-white/5 hover:border-red-500 shadow-lg">
                            {contact.number}
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white/5 backdrop-blur-2xl rounded-[3rem] p-10 border border-white/10 space-y-8 shadow-2xl relative overflow-hidden group">
                    <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-blue-600/5 rounded-full blur-[100px] group-hover:bg-blue-600/10 transition-all duration-700" />
                    
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-3 relative z-10">
                      <Settings className="w-5 h-5 text-blue-400" />
                      Safety Protocols
                    </h4>
                    
                    <div className="space-y-4 relative z-10">
                      <div 
                        className="flex items-center justify-between p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-red-500/30 transition-all group cursor-pointer"
                      >
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-slate-200">Emergency Preemption</p>
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Clear green corridor for emergency</p>
                        </div>
                        <button 
                          onClick={() => setIsPreemptionActive(!isPreemptionActive)}
                          className={cn(
                            "w-14 h-7 rounded-full p-1 transition-all relative",
                            isPreemptionActive ? "bg-red-600 shadow-[0_0_15px_rgba(220,38,38,0.4)]" : "bg-slate-800"
                          )}
                        >
                          <motion.div 
                            animate={{ x: isPreemptionActive ? 28 : 0 }}
                            className="w-5 h-5 rounded-full bg-white shadow-md" 
                          />
                        </button>
                      </div>

                      {safetyProtocols.map((feature) => (
                        <div 
                          key={feature.id} 
                          className="flex items-center justify-between p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-blue-500/30 transition-all group cursor-pointer"
                        >
                          <div className="space-y-1">
                            <p className="text-sm font-bold text-slate-200">{feature.label}</p>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{feature.desc}</p>
                          </div>
                          <button 
                            onClick={() => toggleProtocol(feature.id)}
                            className={cn(
                              "w-14 h-7 rounded-full p-1 transition-all relative",
                              feature.active ? "bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)]" : "bg-slate-800"
                            )}
                          >
                            <motion.div 
                              animate={{ x: feature.active ? 28 : 0 }}
                              className="w-5 h-5 rounded-full bg-white shadow-md" 
                            />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : activeTab === 'sustainability' ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-12"
              >
                <div className="space-y-4">
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20"
                  >
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Eco-Mobility Dashboard</span>
                  </motion.div>
                  <h1 className="text-5xl sm:text-7xl font-display font-black tracking-tight leading-[0.9] text-white">
                    Eco <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-600">Sustainability.</span>
                  </h1>
                  <p className="text-slate-400 text-lg max-w-xl leading-relaxed font-medium">
                    Track your environmental impact and choose routes that reduce your carbon footprint.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <motion.div 
                    whileHover={{ y: -5 }}
                    className="bg-white/5 backdrop-blur-2xl rounded-[3rem] p-10 border border-white/10 space-y-8 shadow-2xl relative overflow-hidden group"
                  >
                    <div className="absolute -top-20 -right-20 w-80 h-80 bg-emerald-600/5 rounded-full blur-[100px] group-hover:bg-emerald-600/10 transition-all duration-700" />
                    
                    <div className="flex items-center justify-between relative z-10">
                      <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Carbon Savings</h4>
                      <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500">
                        <Leaf className="w-6 h-6 text-emerald-500 group-hover:text-white" />
                      </div>
                    </div>
                    
                    <div className="space-y-4 relative z-10">
                      <div className="space-y-1">
                        <h3 className="text-6xl font-display font-black text-white tracking-tighter">24.5 <span className="text-2xl text-slate-500 font-black">kg</span></h3>
                        <p className="text-sm text-slate-400 font-medium">Total CO2 saved this month by choosing optimized routes.</p>
                      </div>
                      
                      <div className="space-y-3 pt-4">
                        <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
                          <span>Monthly Goal</span>
                          <span className="text-emerald-400">75% Reached</span>
                        </div>
                        <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden border border-white/5 p-1">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '75%' }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.4)]" 
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div 
                    whileHover={{ y: -5 }}
                    className="bg-white/5 backdrop-blur-2xl rounded-[3rem] p-10 border border-white/10 space-y-8 shadow-2xl relative overflow-hidden group"
                  >
                    <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-blue-600/5 rounded-full blur-[100px] group-hover:bg-blue-600/10 transition-all duration-700" />
                    
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] relative z-10">Green Points Balance</h4>
                    
                    <div className="grid grid-cols-2 gap-6 relative z-10">
                      <div className="p-6 rounded-[2rem] bg-white/5 border border-white/5 text-center space-y-2 group-hover:border-blue-500/30 transition-all">
                        <p className="text-4xl font-display font-black text-blue-400 tracking-tighter">1,250</p>
                        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Current Balance</p>
                      </div>
                      <div className="p-6 rounded-[2rem] bg-white/5 border border-white/5 text-center space-y-2 group-hover:border-emerald-500/30 transition-all">
                        <p className="text-4xl font-display font-black text-emerald-400 tracking-tighter">+150</p>
                        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Earned Today</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => showToast('Rewards store coming soon!')}
                      className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl transition-all shadow-lg shadow-emerald-900/20 relative z-10"
                    >
                      Redeem Rewards
                    </button>
                  </motion.div>
                </div>

                <div className="bg-white/5 backdrop-blur-2xl rounded-[3rem] p-10 border border-white/10 space-y-8 shadow-2xl relative overflow-hidden group">
                  <div className="absolute -top-20 -left-20 w-80 h-80 bg-emerald-600/5 rounded-full blur-[100px] group-hover:bg-emerald-600/10 transition-all duration-700" />
                  
                  <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-3 relative z-10">
                    <Zap className="w-5 h-5 text-emerald-400" />
                    Eco-Friendly Route Suggestions
                  </h4>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
                    {[
                      { route: 'Coastal Road via Marine Drive', savings: '1.2kg CO2', time: '+5 mins', type: 'Scenic' },
                      { route: 'Metro Link via MG Road', savings: '4.5kg CO2', time: '-10 mins', type: 'Fastest' },
                    ].map((eco, i) => (
                      <motion.div 
                        key={i} 
                        whileHover={{ x: 5 }}
                        className="flex items-center justify-between p-6 rounded-[2rem] bg-white/5 border border-white/5 hover:border-emerald-500/30 transition-all group/item"
                      >
                        <div className="flex items-center gap-5">
                          <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center group-hover/item:bg-emerald-500 group-hover/item:text-white transition-all duration-500">
                            <Leaf className="w-7 h-7 text-emerald-400 group-hover/item:text-white" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <p className="text-base font-bold text-slate-200">{eco.route}</p>
                              <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded bg-white/5 text-slate-500 border border-white/5">{eco.type}</span>
                            </div>
                            <p className="text-xs text-slate-500 font-medium">Estimated savings: <span className="text-emerald-400 font-bold">{eco.savings}</span></p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-black text-emerald-400">{eco.time}</p>
                          <button 
                            onClick={() => showToast(`Route "${eco.route}" selected!`)}
                            className="text-[10px] text-blue-400 font-black uppercase tracking-widest hover:underline mt-1"
                          >
                            Select Route
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-20 h-20 bg-slate-800 rounded-3xl flex items-center justify-center">
                  <LayoutDashboard className="w-10 h-10 text-slate-500" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl font-display font-bold text-slate-100">{navItems.find(i => i.id === activeTab)?.label}</h2>
                  <p className="text-slate-500 max-w-sm">This module is currently under development. Stay tuned for advanced AI mobility features.</p>
                </div>
                <button 
                  onClick={() => setActiveTab('planner')}
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl transition-all"
                >
                  Back to Planner
                </button>
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="py-10 px-10 border-t border-slate-800/50 bg-[#0A0B10]">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-3">
              <div className="bg-slate-800 p-1.5 rounded-lg">
                <Navigation className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-slate-100">
                SafeRoute <span className="text-blue-500">AI</span>
              </span>
            </div>
            
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Intelligence by</span>
              <span className="text-sm font-display font-bold text-slate-100 flex items-center gap-2">
                <div className="w-4 h-4 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full" />
                Gemini AI
              </span>
            </div>

            <p className="text-slate-500 text-xs font-medium uppercase tracking-widest">
              © 2026 SafeRoute AI
            </p>
          </div>
        </footer>

        {/* Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div 
              initial={{ opacity: 0, y: 50, x: '-50%' }}
              animate={{ opacity: 1, y: 0, x: '-50%' }}
              exit={{ opacity: 0, y: 50, x: '-50%' }}
              className="fixed bottom-10 left-1/2 z-50 px-6 py-3 bg-blue-600 text-white font-bold text-sm rounded-full shadow-2xl shadow-blue-900/40 border border-blue-400/30 backdrop-blur-md"
            >
              <div className="flex items-center gap-3">
                <Info className="w-4 h-4" />
                {toast}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
