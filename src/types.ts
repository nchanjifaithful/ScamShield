export type ScamVerdict = 'Likely safe' | 'Needs verification' | 'Suspicious' | 'High risk scam' | 'Uncertain';

export interface ScamAnalysis {
  verdict: ScamVerdict;
  riskScore: number; // 0-100
  scamType: string;
  whySafeOrRisky: string;
  keyRedFlags: string[];
  missingOrInconsistent: string;
  safeNextSteps: string[];
  userSafetyNote: string;
  audioAnalysisNote?: string;
  // Legacy fields for UI compatibility if needed, but we'll update UI
  whatThisIs?: string;
  whySuspicious?: string[];
  whatTheyWant?: string;
  whatToDo?: string[];
  howToVerify?: string;
  similarScams?: string[];
}

export type InputType = 'TEXT' | 'AUDIO' | 'JOB' | 'URL' | 'SCREENSHOT';
