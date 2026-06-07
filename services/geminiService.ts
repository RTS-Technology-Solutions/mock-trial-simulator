// DEPRECATED - This file is no longer used
// Original Gemini API integration removed in Phase 1
// Will be replaced with WebLLM local inference in Phase 4

import { Settings } from '../types';

export const generateMockTrialArguments = async (
  _ai: any,
  _extractedText: string,
  _settings: Settings
): Promise<string> => {
  throw new Error('Gemini API integration deprecated. WebLLM integration coming in Phase 4.');
};
