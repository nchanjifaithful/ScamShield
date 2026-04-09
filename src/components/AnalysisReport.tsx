import React from 'react';
import { ScamAnalysis } from '../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShieldAlert, ShieldCheck, AlertTriangle, Info, CheckCircle2, Target, Zap, Shield, HelpCircle, ArrowRight, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface AnalysisReportProps {
  analysis: ScamAnalysis;
}

const getVerdictStyles = (verdict: string) => {
  switch (verdict) {
    case 'High risk scam': return {
      bg: 'bg-red-500',
      text: 'text-red-500',
      border: 'border-red-200',
      lightBg: 'bg-red-50',
      gradient: 'from-red-500 to-red-600'
    };
    case 'Suspicious': return {
      bg: 'bg-orange-500',
      text: 'text-orange-500',
      border: 'border-orange-200',
      lightBg: 'bg-orange-50',
      gradient: 'from-orange-500 to-orange-600'
    };
    case 'Needs verification': return {
      bg: 'bg-amber-500',
      text: 'text-amber-500',
      border: 'border-amber-200',
      lightBg: 'bg-amber-50',
      gradient: 'from-amber-500 to-amber-600'
    };
    case 'Uncertain': return {
      bg: 'bg-blue-500',
      text: 'text-blue-500',
      border: 'border-blue-200',
      lightBg: 'bg-blue-50',
      gradient: 'from-blue-500 to-blue-600'
    };
    case 'Likely safe': return {
      bg: 'bg-emerald-500',
      text: 'text-emerald-500',
      border: 'border-emerald-200',
      lightBg: 'bg-emerald-50',
      gradient: 'from-emerald-500 to-emerald-600'
    };
    default: return {
      bg: 'bg-slate-500',
      text: 'text-slate-500',
      border: 'border-slate-200',
      lightBg: 'bg-slate-50',
      gradient: 'from-slate-500 to-slate-600'
    };
  }
};

const getVerdictIcon = (verdict: string) => {
  switch (verdict) {
    case 'High risk scam': return <ShieldAlert className="w-8 h-8" />;
    case 'Suspicious': return <AlertTriangle className="w-8 h-8" />;
    case 'Needs verification': return <Info className="w-8 h-8" />;
    case 'Uncertain': return <HelpCircle className="w-8 h-8" />;
    case 'Likely safe': return <ShieldCheck className="w-8 h-8" />;
    default: return null;
  }
};

export const AnalysisReport: React.FC<AnalysisReportProps> = ({ analysis }) => {
  const styles = getVerdictStyles(analysis.verdict);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8"
    >
      {/* Verdict Hero Card */}
      <Card className={`relative overflow-hidden border-none shadow-2xl shadow-${styles.bg}/10 rounded-[2.5rem]`}>
        <div className={`absolute inset-0 bg-gradient-to-br ${styles.gradient} opacity-10`} />
        <CardContent className="relative p-10 md:p-14 flex flex-col md:flex-row items-center gap-10">
          <div className={`flex-shrink-0 w-24 h-24 rounded-3xl ${styles.bg} text-white flex items-center justify-center shadow-2xl shadow-${styles.bg}/40`}>
            {getVerdictIcon(analysis.verdict)}
          </div>
          <div className="flex-grow text-center md:text-left space-y-4">
            <div className="space-y-1">
              <Badge variant="outline" className={`border-${styles.bg}/30 text-${styles.bg} bg-${styles.bg}/5 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest`}>
                {analysis.scamType !== 'none detected' ? analysis.scamType : 'Security Audit Result'}
              </Badge>
              <h2 className={`text-4xl md:text-5xl font-display font-black tracking-tight text-slate-900`}>
                {analysis.verdict}
              </h2>
            </div>
            <p className="text-lg text-slate-600 font-medium max-w-2xl leading-relaxed">
              {analysis.whySafeOrRisky || analysis.whatThisIs}
            </p>
            {analysis.userSafetyNote && (
              <div className="p-4 rounded-2xl bg-red-50 border border-red-100 text-red-700 font-bold flex items-center gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                {analysis.userSafetyNote}
              </div>
            )}
          </div>
          <div className="flex-shrink-0 flex flex-col items-center justify-center p-6 rounded-[2rem] bg-white shadow-xl border border-slate-100 min-w-[160px]">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Risk Score</span>
            <span className={`text-5xl font-display font-black text-slate-900`}>{analysis.riskScore}</span>
            <span className="text-sm font-bold text-slate-400">/ 100</span>
          </div>
        </CardContent>
      </Card>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Suspicious Signals - Large Column */}
        <Card className="md:col-span-7 rounded-[2rem] border-slate-100 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-slate-100 p-8">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-100 text-amber-600">
                <Target className="w-5 h-5" />
              </div>
              <CardTitle className="font-display font-bold text-xl">Deception Signals</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8 space-y-4">
            {(analysis.keyRedFlags || analysis.whySuspicious || []).map((point, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 items-start p-4 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-amber-200 hover:bg-amber-50/30 transition-all"
              >
                <div className="mt-1 w-2 h-2 rounded-full bg-amber-400 group-hover:scale-150 transition-transform" />
                <span className="text-slate-700 font-medium leading-relaxed">{point}</span>
              </motion.div>
            ))}
            {analysis.missingOrInconsistent && (
              <div className="mt-6 p-4 rounded-2xl bg-slate-100 border border-slate-200">
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Missing or Inconsistent</h4>
                <p className="text-slate-600 text-sm italic">{analysis.missingOrInconsistent}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Scammer Goal - Small Column */}
        <Card className="md:col-span-5 rounded-[2rem] border-slate-100 shadow-sm bg-slate-900 text-white overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white/10 text-white">
                <Zap className="w-5 h-5" />
              </div>
              <CardTitle className="font-display font-bold text-xl">The Objective</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8 pt-0 space-y-6">
            <p className="text-slate-300 text-lg leading-relaxed font-medium">
              The attacker is attempting to:
            </p>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-xl font-bold tracking-tight leading-snug">
              {analysis.whatTheyWant}
            </div>
            {analysis.audioAnalysisNote && (
              <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm italic">
                <span className="font-bold block text-blue-400 mb-1">Audio Forensics:</span>
                {analysis.audioAnalysisNote}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Steps - Full Width */}
        <Card className="md:col-span-12 rounded-[2rem] border-slate-100 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-slate-100 p-8">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600">
                <Shield className="w-5 h-5" />
              </div>
              <CardTitle className="font-display font-bold text-xl">Immediate Countermeasures</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(analysis.safeNextSteps || analysis.whatToDo || []).map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                  className="flex gap-4 items-center p-5 rounded-2xl bg-white border border-slate-100 hover:border-emerald-200 hover:shadow-md transition-all"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black text-sm">
                    {i + 1}
                  </div>
                  <span className="text-slate-700 font-bold">{step}</span>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Verification - Half Width */}
        <Card className="md:col-span-6 rounded-[2rem] border-slate-100 shadow-sm overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
                <HelpCircle className="w-5 h-5" />
              </div>
              <CardTitle className="font-display font-bold text-xl">How to Verify</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            <p className="text-slate-600 leading-relaxed font-medium bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
              {analysis.howToVerify}
            </p>
          </CardContent>
        </Card>

        {/* Similar Scams - Half Width */}
        <Card className="md:col-span-6 rounded-[2rem] border-slate-100 shadow-sm overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-slate-100 text-slate-600">
                <AlertCircle className="w-5 h-5" />
              </div>
              <CardTitle className="font-display font-bold text-xl">Related Threats</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8 pt-0 space-y-4">
            <div className="flex flex-col gap-3">
              {(analysis.similarScams || []).map((scam, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 group cursor-default">
                  <span className="font-bold text-slate-700">{scam}</span>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-900 group-hover:translate-x-1 transition-all" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="text-center py-10">
        <p className="text-slate-400 text-sm font-bold uppercase tracking-[0.2em]">
          End of Adversarial Audit Report
        </p>
      </div>
    </motion.div>
  );
};

