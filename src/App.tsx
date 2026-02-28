import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Upload, 
  ShieldCheck, 
  Zap, 
  Activity, 
  Users, 
  ChevronRight, 
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Menu,
  X
} from 'lucide-react';
import { analyzeFruitImage, AnalysisResult } from './services/gemini';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePredict = async () => {
    if (!selectedImage) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const analysis = await analyzeFruitImage(selectedImage);
      setResult(analysis);
    } catch (err) {
      setError("Failed to analyze image. Please try again.");
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-agri-green rounded-lg flex items-center justify-center">
                <ShieldCheck className="text-white w-6 h-6" />
              </div>
              <span className="font-bold text-xl tracking-tight text-agri-green hidden sm:block">
                FruitGuard AI
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('home')} className="text-slate-600 hover:text-agri-green font-medium transition-colors">Home</button>
              <button onClick={() => scrollToSection('features')} className="text-slate-600 hover:text-agri-green font-medium transition-colors">About</button>
              <button onClick={() => scrollToSection('contact')} className="text-slate-600 hover:text-agri-green font-medium transition-colors">Contact</button>
              <button 
                onClick={() => scrollToSection('upload')}
                className="btn-primary py-2"
              >
                Get Started
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
            >
              <div className="px-4 py-6 flex flex-col gap-4">
                <button onClick={() => scrollToSection('home')} className="text-left text-slate-600 font-medium">Home</button>
                <button onClick={() => scrollToSection('features')} className="text-left text-slate-600 font-medium">About</button>
                <button onClick={() => scrollToSection('contact')} className="text-left text-slate-600 font-medium">Contact</button>
                <button 
                  onClick={() => scrollToSection('upload')}
                  className="btn-primary w-full"
                >
                  Get Started
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section id="home" className="relative py-20 lg:py-32 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-10">
            <div className="absolute top-20 left-10 w-64 h-64 bg-agri-green rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-agri-orange rounded-full blur-3xl animate-pulse delay-700" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block px-4 py-1.5 bg-agri-light-green text-agri-green rounded-full text-sm font-semibold mb-6">
                  Next-Gen Agricultural AI
                </span>
                <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
                  AI-Based Fruit <br />
                  <span className="text-agri-green">Damage Detection</span> System
                </h1>
                <p className="text-lg text-slate-600 mb-8 max-w-lg">
                  Empowering farmers with advanced machine learning to instantly detect, assess, and grade fruit quality. Reduce waste and maximize yield with precision.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => scrollToSection('upload')}
                    className="btn-primary flex items-center gap-2"
                  >
                    Upload Fruit Image <ChevronRight size={20} />
                  </button>
                  <button 
                    onClick={() => scrollToSection('features')}
                    className="px-6 py-3 rounded-full font-medium text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    Learn More
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=1000" 
                    alt="Fresh Fruits" 
                    className="w-full h-auto object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                {/* Floating Stats */}
                <div className="absolute -bottom-6 -left-6 glass-card p-6 z-20 hidden sm:block">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-agri-orange rounded-full flex items-center justify-center">
                      <Zap className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-medium">Analysis Speed</p>
                      <p className="text-xl font-bold text-slate-900">&lt; 2 Seconds</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Core Features</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Our system utilizes state-of-the-art neural networks to provide comprehensive fruit assessment.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: <ShieldCheck />, title: "Automatic Damage Detection", desc: "Instantly identify bruises, rot, and pests with high accuracy." },
                { icon: <Activity />, title: "Quality Grading", desc: "Classify fruits into premium, standard, or industrial grades." },
                { icon: <Zap />, title: "Real-Time Analysis", desc: "Get instant feedback on fruit health directly from your device." },
                { icon: <Users />, title: "Farmer Friendly", desc: "Simple interface designed for ease of use in the field." }
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all"
                >
                  <div className="w-14 h-14 bg-agri-light-green text-agri-green rounded-xl flex items-center justify-center mb-6">
                    {React.cloneElement(feature.icon as React.ReactElement, { size: 28 })}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Upload Section */}
        <section id="upload" className="py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-card p-8 md:p-12">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Analyze Your Fruit</h2>
                <p className="text-slate-600">Upload a clear photo of the fruit for instant assessment.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                {/* Left: Upload Area */}
                <div className="space-y-6">
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const file = e.dataTransfer.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => setSelectedImage(reader.result as string);
                        reader.readAsDataURL(file);
                      }
                    }}
                    className={`border-2 border-dashed rounded-2xl p-8 transition-all cursor-pointer flex flex-col items-center justify-center min-h-[300px] ${
                      selectedImage ? 'border-agri-green bg-agri-light-green/20' : 'border-slate-200 hover:border-agri-green hover:bg-slate-50'
                    }`}
                  >
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept="image/*"
                      onChange={handleImageUpload}
                    />
                    
                    {selectedImage ? (
                      <div className="relative w-full h-full">
                        <img 
                          src={selectedImage} 
                          alt="Preview" 
                          className="w-full h-64 object-contain rounded-lg"
                        />
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedImage(null);
                            setResult(null);
                          }}
                          className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-lg"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                          <Upload className="text-slate-400" />
                        </div>
                        <p className="text-slate-900 font-medium">Click or drag image to upload</p>
                        <p className="text-slate-500 text-sm mt-1">PNG, JPG up to 10MB</p>
                      </>
                    )}
                  </div>

                  <div className="flex gap-4">
                    <button 
                      disabled={!selectedImage || isAnalyzing}
                      onClick={handlePredict}
                      className="flex-grow btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="animate-spin" /> Analyzing...
                        </>
                      ) : (
                        <>
                          <Activity size={20} /> Predict Damage
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Right: Results Area */}
                <div className="bg-slate-50 rounded-2xl p-8 flex flex-col">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <ImageIcon size={20} className="text-agri-green" /> Analysis Results
                  </h3>

                  <AnimatePresence mode="wait">
                    {result ? (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                      >
                        <div className={`p-4 rounded-xl flex items-center gap-3 ${
                          result.status === 'Healthy' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {result.status === 'Healthy' ? <CheckCircle2 /> : <AlertCircle />}
                          <div>
                            <p className="text-sm font-medium opacity-80 uppercase tracking-wider">Status</p>
                            <p className="text-xl font-bold">{result.status}</p>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between items-end mb-2">
                            <p className="text-sm font-medium text-slate-500">Damage Assessment</p>
                            <p className="text-lg font-bold text-slate-900">{result.damagePercentage}%</p>
                          </div>
                          <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${result.damagePercentage}%` }}
                              className={`h-full rounded-full ${
                                result.damagePercentage > 50 ? 'bg-red-500' : 
                                result.damagePercentage > 0 ? 'bg-agri-orange' : 'bg-agri-green'
                              }`}
                            />
                          </div>
                        </div>

                        <div>
                          <p className="text-sm font-medium text-slate-500 mb-2">AI Description</p>
                          <p className="text-slate-700 leading-relaxed text-sm italic">
                            "{result.description}"
                          </p>
                        </div>

                        <button 
                          onClick={() => {
                            setSelectedImage(null);
                            setResult(null);
                          }}
                          className="w-full py-3 text-agri-green font-medium hover:bg-agri-light-green rounded-xl transition-colors"
                        >
                          Analyze Another
                        </button>
                      </motion.div>
                    ) : (
                      <div className="flex-grow flex flex-col items-center justify-center text-center text-slate-400">
                        <Activity size={48} className="mb-4 opacity-20" />
                        <p>Upload an image and click predict to see results here.</p>
                      </div>
                    )}
                  </AnimatePresence>

                  {error && (
                    <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm flex items-center gap-2">
                      <AlertCircle size={16} /> {error}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-agri-green text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Get in Touch</h2>
                <p className="text-agri-light-green/80 mb-8 text-lg">
                  Have questions about our AI fruit detection system? We're here to help farmers and researchers worldwide.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                      <ShieldCheck />
                    </div>
                    <div>
                      <p className="font-bold">Project Office</p>
                      <p className="text-agri-light-green/60">Innovation Hub, Agri-Tech University</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 text-slate-900">
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-agri-green outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                      <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-agri-green outline-none transition-all" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                    <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-agri-green outline-none transition-all" placeholder="How can we help you?"></textarea>
                  </div>
                  <button className="w-full btn-primary">Send Message</button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-agri-green w-8 h-8" />
              <span className="font-bold text-xl text-white">FruitGuard AI</span>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-white font-medium mb-1">Automated Detection and Assessment of Fruit Damage</p>
              <p className="text-sm">Developed by [Your Name] • {new Date().getFullYear()}</p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-800 text-center text-xs">
            <p>&copy; {new Date().getFullYear()} FruitGuard AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
