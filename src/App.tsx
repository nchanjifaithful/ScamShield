import React, { useState, useEffect } from 'react';
import { Shield, Search, AlertCircle, MessageSquare, Phone, Briefcase, Link as LinkIcon, Camera, Loader2, Sparkles, Fingerprint } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { analyzeScam } from './services/geminiService';
import { ScamAnalysis, InputType } from './types';
import { AnalysisReport } from './components/AnalysisReport';
import { motion, AnimatePresence } from 'motion/react';

const ScanningOverlay = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="absolute inset-0 z-50 flex flex-col items-center justify-center glass rounded-2xl overflow-hidden"
  >
    <div className="relative w-64 h-64 flex items-center justify-center">
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 bg-brand-primary/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 border-2 border-dashed border-brand-primary/30 rounded-full"
      />
      <Fingerprint className="w-24 h-24 text-brand-primary animate-pulse" />
      <motion.div 
        className="absolute top-0 left-0 w-full h-1 bg-brand-primary/50 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
        animate={{ top: ['0%', '100%', '0%'] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
    <div className="mt-8 text-center space-y-2">
      <h3 className="text-xl font-display font-bold tracking-tight">Scanning for Deception...</h3>
      <p className="text-slate-500 text-sm animate-pulse">Executing 7-layer adversarial audit</p>
    </div>
  </motion.div>
);

export default function App() {
  const [content, setContent] = useState('');
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<ScamAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<InputType>('TEXT');

  const handleAnalyze = async () => {
    if (!content.trim() && !attachedFile) return;

    setIsAnalyzing(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await analyzeScam(content, attachedFile);
      setAnalysis(result);
      // Scroll to results
      setTimeout(() => {
        document.getElementById('report-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const isAudio = file.type.startsWith('audio/');
      const isImage = file.type.startsWith('image/');
      
      if ((activeTab === 'AUDIO' && isAudio) || (activeTab === 'SCREENSHOT' && isImage)) {
        setAttachedFile(file);
        setContent(''); // Clear text content if file is uploaded
      } else {
        setError(`Please upload a valid ${activeTab === 'AUDIO' ? 'audio' : 'image'} file.`);
      }
    }
  };

  const removeFile = () => {
    setAttachedFile(null);
  };

  const inputPlaceholders: Record<InputType, string> = {
    TEXT: "Paste the SMS, WhatsApp message, or email here...",
    AUDIO: "Paste the transcript of the voice note or phone call here...",
    JOB: "Paste the job listing or recruitment message here...",
    URL: "Paste the suspicious link or website address here...",
    SCREENSHOT: "Describe what you see in the screenshot (e.g., 'A message from a bank asking for my PIN')..."
  };

  return (
    <div className="min-h-screen selection:bg-brand-primary selection:text-white pb-20">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-accent/5 rounded-full blur-[120px]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 w-full glass border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 p-2 rounded-xl shadow-lg shadow-slate-900/20">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-display font-extrabold tracking-tight">
              Scam<span className="text-brand-primary">Shield</span>
            </h1>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
              <Sparkles className="w-3 h-3 text-brand-secondary" />
              <span>AI-Powered Defense</span>
            </div>
            <Button variant="ghost" size="sm" className="rounded-full text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-slate-900">
              How it works
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 mt-12 space-y-12">
        {/* Hero Section */}
        <section className="text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-bold uppercase tracking-wider"
          >
            <Fingerprint className="w-3 h-3" />
            Zero-Trust Intelligence
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-display font-black tracking-tight leading-[0.95]"
          >
            Stop Scams <br />
            <span className="text-gradient">Before They Start.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-500 max-w-xl mx-auto leading-relaxed"
          >
            The world's first adversarially hardened AI system designed to expose deepfakes, 
            phishing, and social engineering in seconds.
          </motion.p>
        </section>

        {/* Audit Tool */}
        <section className="relative">
          <Tabs defaultValue="TEXT" onValueChange={(v) => setActiveTab(v as InputType)} className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="h-14 p-1.5 bg-slate-200/50 backdrop-blur-md rounded-2xl border border-white/50">
                <TabsTrigger value="TEXT" className="px-6 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-brand-primary transition-all">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  <span className="text-xs font-bold uppercase tracking-wider">Text</span>
                </TabsTrigger>
                <TabsTrigger value="AUDIO" className="px-6 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-brand-primary transition-all">
                  <Phone className="w-4 h-4 mr-2" />
                  <span className="text-xs font-bold uppercase tracking-wider">Audio</span>
                </TabsTrigger>
                <TabsTrigger value="JOB" className="px-6 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-brand-primary transition-all">
                  <Briefcase className="w-4 h-4 mr-2" />
                  <span className="text-xs font-bold uppercase tracking-wider">Job</span>
                </TabsTrigger>
                <TabsTrigger value="URL" className="px-6 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-brand-primary transition-all">
                  <LinkIcon className="w-4 h-4 mr-2" />
                  <span className="text-xs font-bold uppercase tracking-wider">Link</span>
                </TabsTrigger>
                <TabsTrigger value="SCREENSHOT" className="px-6 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-brand-primary transition-all">
                  <Camera className="w-4 h-4 mr-2" />
                  <span className="text-xs font-bold uppercase tracking-wider">Image</span>
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="relative group">
              <Card className="glass rounded-3xl border-slate-200/50 shadow-2xl shadow-brand-primary/5 overflow-hidden transition-all duration-500 group-focus-within:ring-4 group-focus-within:ring-brand-primary/10">
                <AnimatePresence>
                  {isAnalyzing && <ScanningOverlay />}
                </AnimatePresence>
                
                {(activeTab === 'AUDIO' || activeTab === 'SCREENSHOT') && !attachedFile ? (
                  <div className="min-h-[280px] flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-200 m-4 rounded-2xl bg-slate-50/30 group-hover:border-brand-primary/30 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-brand-primary/10 flex items-center justify-center mb-4">
                      {activeTab === 'AUDIO' ? <Phone className="w-8 h-8 text-brand-primary" /> : <Camera className="w-8 h-8 text-brand-primary" />}
                    </div>
                    <h3 className="text-xl font-display font-bold text-slate-900 mb-2">
                      Upload {activeTab === 'AUDIO' ? 'Audio Conversation' : 'Screenshot'}
                    </h3>
                    <p className="text-slate-500 text-center max-w-xs mb-6">
                      {activeTab === 'AUDIO' 
                        ? "Upload a voice note or recorded call (MP3, WAV, M4A) for deepfake and deception analysis."
                        : "Upload a screenshot of a suspicious message, email, or profile for OCR and scam analysis."}
                    </p>
                    <input
                      type="file"
                      id="file-upload"
                      className="hidden"
                      accept={activeTab === 'AUDIO' ? "audio/*" : "image/*"}
                      onChange={handleFileChange}
                    />
                    <label htmlFor="file-upload">
                      <Button variant="outline" className="rounded-xl border-2 border-slate-200 hover:border-brand-primary hover:text-brand-primary h-12 px-8 font-bold cursor-pointer" asChild>
                        <span>Select {activeTab === 'AUDIO' ? 'Audio' : 'Image'} File</span>
                      </Button>
                    </label>
                    <div className="mt-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      <AlertCircle className="w-3 h-3" />
                      <span>Max file size: 10MB</span>
                    </div>
                  </div>
                ) : (activeTab === 'AUDIO' || activeTab === 'SCREENSHOT') && attachedFile ? (
                  <div className="min-h-[280px] flex flex-col items-center justify-center p-8">
                    <div className="w-full max-w-md p-6 rounded-2xl bg-white border-2 border-brand-primary/20 shadow-xl shadow-brand-primary/5 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center">
                        {activeTab === 'AUDIO' ? <Phone className="w-6 h-6 text-brand-primary" /> : <Camera className="w-6 h-6 text-brand-primary" />}
                      </div>
                      <div className="flex-grow overflow-hidden">
                        <p className="font-bold text-slate-900 truncate">{attachedFile.name}</p>
                        <p className="text-xs text-slate-500">{(attachedFile.size / (1024 * 1024)).toFixed(2)} MB • Ready for Audit</p>
                      </div>
                      <Button variant="ghost" size="icon" onClick={removeFile} className="text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg">
                        <AlertCircle className="w-5 h-5" />
                      </Button>
                    </div>
                    {activeTab === 'SCREENSHOT' && attachedFile.type.startsWith('image/') && (
                      <div className="mt-4 w-32 h-32 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                        <img 
                          src={URL.createObjectURL(attachedFile)} 
                          alt="Preview" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}
                    <p className="mt-6 text-sm text-slate-500 font-medium">Click "Run Security Audit" to begin forensic analysis.</p>
                  </div>
                ) : (
                  <Textarea
                    placeholder={inputPlaceholders[activeTab]}
                    className="min-h-[280px] border-none focus-visible:ring-0 text-xl p-8 resize-none bg-transparent placeholder:text-slate-300 font-medium leading-relaxed"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                )}
                
                <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Analysis Depth</span>
                      <span className="text-xs font-bold text-slate-600">7-Layer Adversarial Audit</span>
                    </div>
                  </div>
                  <Button 
                    onClick={handleAnalyze} 
                    disabled={isAnalyzing || (!content.trim() && !attachedFile)}
                    className="bg-slate-900 text-white hover:bg-brand-primary px-10 h-14 rounded-2xl font-display font-bold text-lg shadow-xl shadow-slate-900/20 transition-all active:scale-95"
                  >
                    {isAnalyzing ? (
                      <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                      <>
                        <Search className="w-5 h-5 mr-3" />
                        Run Security Audit
                      </>
                    )}
                  </Button>
                </div>
              </Card>
            </div>
          </Tabs>
        </section>

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl mx-auto"
            >
              <Alert variant="destructive" className="rounded-2xl border-2 bg-red-50/50 backdrop-blur-md">
                <AlertCircle className="h-5 w-5" />
                <AlertTitle className="font-display font-bold">Audit Interrupted</AlertTitle>
                <AlertDescription className="text-sm font-medium opacity-80">{error}</AlertDescription>
              </Alert>
            </motion.div>
          )}

          {analysis && (
            <div id="report-section" className="pt-12">
              <AnalysisReport analysis={analysis} />
            </div>
          )}
        </AnimatePresence>

        {/* Trust Indicators */}
        {!analysis && !isAnalyzing && (
          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12"
          >
            {[
              { 
                icon: Shield, 
                title: "Privacy Encrypted", 
                desc: "Real-time analysis with zero data retention. Your privacy is our priority." 
              },
              { 
                icon: Fingerprint, 
                title: "Adversarial Logic", 
                desc: "Trained on millions of scam patterns to detect even the most subtle manipulation." 
              },
              { 
                icon: Sparkles, 
                title: "Instant Verdict", 
                desc: "Get a definitive risk score and clear action steps in less than 5 seconds." 
              }
            ].map((item, i) => (
              <div key={i} className="group p-6 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-4 group-hover:bg-brand-primary/10 transition-colors">
                  <item.icon className="w-6 h-6 text-slate-400 group-hover:text-brand-primary transition-colors" />
                </div>
                <h3 className="font-display font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </motion.section>
        )}
      </main>

      <footer className="max-w-5xl mx-auto px-6 py-20 text-center space-y-4">
        <div className="flex items-center justify-center gap-2 opacity-30 grayscale">
          <Shield className="w-4 h-4" />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">ScamShield Defense</span>
        </div>
        <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">
          © 2026 Deception Intelligence Engine • Built for Human Safety
        </p>
      </footer>
    </div>
  );
}
