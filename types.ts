export enum Role {
  PLAINTIFF = 'Plaintiff',
  DEFENDANT = 'Defendant',
}

export enum ArgumentDepth {
  BASIC = 'Basic',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced',
}

export enum ToneStyle {
  AGGRESSIVE = 'Aggressive',
  CONSERVATIVE = 'Conservative',
  BALANCED = 'Balanced',
}

export interface CaseFile {
  id: string;
  name: string;
  text: string;
}

export interface Settings {
  selectedRole: Role;
  argumentDepth: ArgumentDepth;
  focusAreas: string[];
  toneStyle: ToneStyle;
  requireCitations: boolean;
}

// Predefined focus areas
export enum FocusAreaOptions {
  BREACH_OF_CONTRACT = "Breach of Contract",
  NEGLIGENCE = "Negligence",
  INTELLECTUAL_PROPERTY = "Intellectual Property",
  TORTS = "Torts",
  CRIMINAL_DEFENSE = "Criminal Defense",
  CIVIL_RIGHTS = "Civil Rights",
  FAMILY_LAW = "Family Law",
  REAL_ESTATE = "Real Estate",
}

export interface User {
  uid: string;
  name: string;
  email: string;
  photoURL?: string;
}

export interface UserQuota {
  dailyGenerations: number;
  lastReset: Date;
  maxDailyGenerations: number;
}

export enum ModalType {
  HELP = 'help',
}

// New types for local LLM and RAG
export interface ModelLoadProgress {
  progress: number; // 0 to 1
  text: string;
  timeElapsed?: number;
}

export interface LegalCase {
  id: string;
  title: string;
  year: number;
  jurisdiction: string;
  summary: string;
  keyFacts: string[];
  legalIssues: string[];
  holdings: string[];
  precedentValue: string;
  embedding?: number[];
}

export interface ArgumentGrade {
  overallScore: number; // 0-100
  breakdown: {
    citationAccuracy: number;
    logicCoherence: number;
    evidenceSupport: number;
    weaknessDetection: string[];
    counterargumentPrep: string[];
  };
  suggestions: string[];
}