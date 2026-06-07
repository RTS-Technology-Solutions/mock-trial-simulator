
import React, { useState, useCallback, useEffect } from 'react';
// import { onAuthStateChanged } from 'firebase/auth'; // Disabled until Firebase deployed
import { CaseFile, Settings, User, ModalType } from './types';
import { 
  DEFAULT_ROLE, DEFAULT_ARGUMENT_DEPTH, DEFAULT_FOCUS_AREAS, 
  DEFAULT_TONE_STYLE, DEFAULT_REQUIRE_CITATIONS,
  SUPPORT_EMAIL, LEGAL_DISCLAIMER_TEXT, LEGAL_DISCLAIMER_TITLE
} from './constants';
// import { auth, checkQuota } from './services/authService'; // Disabled until Firebase deployed
import LoginScreen from './components/LoginScreen';
import FileUpload from './components/FileUpload';
import SettingsPanel from './components/SettingsPanel';
import ResultsDisplay from './components/ResultsDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import Header from './components/Header';
import Footer from './components/Footer';
import DisclaimerModal from './components/DisclaimerModal';
import SupportModal from './components/SupportModal';
import Tooltip from './components/Tooltip';
import { extractTextFromPdf } from './services/pdfService';
// import { generateMockTrialArguments } from './services/localLLMService'; // TODO: Create local LLM service

// TEMPORARY: Disable authentication until Firebase is deployed
// Set this to true once Firebase credentials are configured and deployed
const ENABLE_FIREBASE_AUTH = false;

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [userQuota, setUserQuota] = useState<{ remaining: number; max: number }>({ remaining: 10, max: 10 });

  const [disclaimerAccepted, setDisclaimerAccepted] = useState<boolean>(false);
  const [showDisclaimer, setShowDisclaimer] = useState<boolean>(false);

  const [caseFiles, setCaseFiles] = useState<CaseFile[]>([]);
  const [isLoadingPdf, setIsLoadingPdf] = useState<boolean>(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const [settings, setSettings] = useState<Settings>({
    selectedRole: DEFAULT_ROLE,
    argumentDepth: DEFAULT_ARGUMENT_DEPTH,
    focusAreas: DEFAULT_FOCUS_AREAS as string[],
    toneStyle: DEFAULT_TONE_STYLE,
    requireCitations: DEFAULT_REQUIRE_CITATIONS,
  });

  const [generatedArguments, setGeneratedArguments] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [modelLoading, _setModelLoading] = useState<boolean>(false); // TODO: Phase 4 - Will be used for WebLLM loading
  const [modelProgress, _setModelProgress] = useState<number>(0); // TODO: Phase 4 - Will track model download progress

  const [showSupportModal, setShowSupportModal] = useState<boolean>(false);
  // Support modal type is now only for HELP
  // const [supportModalType, setSupportModalType] = useState<ModalType>(ModalType.HELP); 
  
  // Simulation limit state and logic removed
  // const [simulationsToday, setSimulationsToday] = useState<number>(0);
  // const simulationsLeft = DAILY_SIMULATION_LIMIT - simulationsToday;
  // const atUsageLimit = simulationsLeft <= 0;
  // const nearingUsageLimit = simulationsLeft > 0 && simulationsLeft <= SIMULATION_LIMIT_WARNING_THRESHOLD;

  // Firebase auth state listener
  useEffect(() => {
    // TEMPORARY: Skip Firebase auth until deployed
    if (!ENABLE_FIREBASE_AUTH) {
      // Use mock user for local development
      const mockUser: User = {
        uid: 'dev-user-local',
        email: 'developer@localhost',
        name: 'Local Developer',
        photoURL: undefined
      };
      setCurrentUser(mockUser);
      setIsAuthenticated(true);
      setUserQuota({ remaining: 999, max: 999 }); // Unlimited for local dev
      setAuthLoading(false);
      
      const accepted = localStorage.getItem('disclaimerAccepted_v2') === 'true';
      setDisclaimerAccepted(accepted);
      
      return; // Skip Firebase listener
    }

    // Original Firebase authentication code (will be used after deployment)
    // const { onAuthStateChanged } = require('firebase/auth');
    // const { auth, checkQuota } = require('./services/authService');
    // const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
    //   setAuthLoading(true);
    //   if (firebaseUser) {
    //     const user: User = {
    //       uid: firebaseUser.uid,
    //       email: firebaseUser.email || '',
    //       name: firebaseUser.displayName || 'Anonymous',
    //       photoURL: firebaseUser.photoURL || undefined
    //     };
    //     setCurrentUser(user);
    //     setIsAuthenticated(true);
    //     
    //     // Check quota
    //     try {
    //       const quota = await checkQuota(firebaseUser.uid);
    //       setUserQuota({ remaining: quota.remaining, max: 10 });
    //     } catch (error) {
    //       console.error('Error checking quota:', error);
    //     }
    //   } else {
    //     setCurrentUser(null);
    //     setIsAuthenticated(false);
    //     setUserQuota({ remaining: 10, max: 10 });
    //   }
    //   setAuthLoading(false);
    // });

    const accepted = localStorage.getItem('disclaimerAccepted_v2') === 'true';
    setDisclaimerAccepted(accepted);

    // return () => unsubscribe();
  }, []);

  // Simulation limit functions (loadSimulationsCount, incrementSimulationsCount) removed

  // Show disclaimer when user first authenticates
  useEffect(() => {
    if (isAuthenticated && !disclaimerAccepted) {
      setShowDisclaimer(true);
    }
  }, [isAuthenticated, disclaimerAccepted]);

  const handleAcceptDisclaimer = useCallback(() => {
    localStorage.setItem('disclaimerAccepted_v2', 'true');
    setDisclaimerAccepted(true);
    setShowDisclaimer(false);
  }, []);

  const handleFileUpload = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsLoadingPdf(true);
    setPdfError(null);
    const newCaseFiles: CaseFile[] = [];
    try {
      for (const file of Array.from(files)) {
        if (file.type !== 'application/pdf') {
          setPdfError(`File "${file.name}" is not a PDF. Only PDF files are accepted.`);
          continue;
        }
        const text = await extractTextFromPdf(file);
        newCaseFiles.push({ id: crypto.randomUUID(), name: file.name, text });
      }
      setCaseFiles(prevFiles => [...prevFiles, ...newCaseFiles]);
    } catch (error) {
      console.error("Error processing PDF:", error);
      setPdfError(error instanceof Error ? error.message : "An unknown error occurred during PDF processing.");
    } finally {
      setIsLoadingPdf(false);
    }
  }, []);

  const removeFile = useCallback((fileId: string) => {
    setCaseFiles(prevFiles => prevFiles.filter(file => file.id !== fileId));
  }, []);

  const handleSettingsChange = useCallback(<K extends keyof Settings,>(key: K, value: Settings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleGenerateArguments = useCallback(async () => {
    if (!currentUser) {
      setGenerationError("Please sign in to generate arguments.");
      return;
    }
    if (caseFiles.length === 0) {
      setGenerationError("Please upload at least one PDF document.");
      return;
    }

    // Check quota (skip in dev mode)
    if (ENABLE_FIREBASE_AUTH) {
      try {
        // const { checkQuota } = require('./services/authService');
        // const hasQuota = await checkQuota(currentUser.uid);
        // if (!hasQuota) {
        //   setGenerationError("Daily generation limit reached. Please try again tomorrow.");
        //   return;
        // }
      } catch (error: any) {
        setGenerationError("Error checking quota: " + error.message);
        return;
      }
    }

    setIsGenerating(true);
    setGeneratedArguments(null);
    setGenerationError(null);

    const combinedText = caseFiles.map(file => `Document: ${file.name}\n\n${file.text}`).join('\n\n---\n\n');
    
    try {
      // TODO: Phase 4 - Replace with WebLLM local inference
      // For now, generate placeholder response to test UI flow
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate processing
      
      const placeholderResult = `
# PLACEHOLDER RESPONSE - WebLLM Integration Coming in Phase 4

## Case Analysis
Analyzing ${caseFiles.length} document(s) with ${combinedText.length} characters of legal text.

## Argument Structure
1. **Opening Statement** - Placeholder for AI-generated opening
2. **Key Points** - Placeholder for argument synthesis  
3. **Counter-Arguments** - Placeholder for opposing view analysis
4. **Conclusion** - Placeholder for closing argument

**Note:** This is a placeholder response. Full AI argument generation will be implemented in Phase 4 using browser-based WebLLM inference.
      `;
      
      setGeneratedArguments(placeholderResult);
      
      // Increment usage count
      // await incrementUsage(currentUser.uid); // Temporarily disabled until Phase 4
    } catch (error: any) {
      console.error("Error generating arguments:", error);
      setGenerationError(error.message || "An error occurred during argument generation.");
    } finally {
      setIsGenerating(false);
    }
  }, [caseFiles, settings, currentUser]);

  const handleReset = () => {
    setCaseFiles([]);
    setSettings({
      selectedRole: DEFAULT_ROLE,
      argumentDepth: DEFAULT_ARGUMENT_DEPTH,
      focusAreas: DEFAULT_FOCUS_AREAS as string[],
      toneStyle: DEFAULT_TONE_STYLE,
      requireCitations: DEFAULT_REQUIRE_CITATIONS,
    });
    setGeneratedArguments(null);
    setPdfError(null);
    setGenerationError(null);
  };

  const openHelpModal = useCallback(() => {
    // setSupportModalType(ModalType.HELP); // ModalType is now only HELP
    setShowSupportModal(true);
  }, []);
  
  // openLimitRequestModal removed

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-700">
        <div className="text-center">
          <LoadingSpinner />
          <p className="mt-4 text-white">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  if (showDisclaimer) {
    return (
      <DisclaimerModal
        title={LEGAL_DISCLAIMER_TITLE}
        onAgree={handleAcceptDisclaimer}
      >
        <div className="text-sm text-slate-600 space-y-3 whitespace-pre-line">{LEGAL_DISCLAIMER_TEXT}</div>
      </DisclaimerModal>
    );
  }
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header currentUser={currentUser} onHelpClick={openHelpModal} />
      <main className="flex-grow container mx-auto px-4 py-8 space-y-8">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold text-slate-700">1. Upload Case Documents</h2>
            <Tooltip text="Upload PDF files of your case documents. Multiple files can be uploaded and their text content will be combined for analysis.">
                <InformationCircleIcon />
            </Tooltip>
          </div>
          <FileUpload onFileUpload={handleFileUpload} disabled={isLoadingPdf} />
          {isLoadingPdf && <div className="mt-4 flex items-center"><LoadingSpinner /> <span className="ml-2">Processing PDFs...</span></div>}
          {pdfError && <p className="mt-2 text-sm text-red-600">{pdfError}</p>}
          {caseFiles.length > 0 && (
            <div className="mt-4 space-y-2">
              <h3 className="text-md font-medium text-slate-600">Uploaded Files:</h3>
              <ul className="list-disc list-inside space-y-1">
                {caseFiles.map(file => (
                  <li key={file.id} className="text-sm text-slate-700 flex justify-between items-center">
                    <span>{file.name}</span>
                    <button 
                      onClick={() => removeFile(file.id)}
                      className="text-red-500 hover:text-red-700 text-xs font-medium"
                      aria-label={`Remove ${file.name}`}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
           <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold text-slate-700">2. Configure Analysis Settings</h2>
            <Tooltip text="Adjust these settings to tailor the AI's analysis to your specific needs. Hover over individual settings for more information.">
                <InformationCircleIcon />
            </Tooltip>
          </div>
          <SettingsPanel settings={settings} onSettingsChange={handleSettingsChange} />
        </div>
        
        <div className="my-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="w-full sm:w-auto">
                  <button
                      onClick={handleGenerateArguments}
                      disabled={isGenerating || caseFiles.length === 0 || isLoadingPdf || userQuota.remaining === 0}
                      className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg shadow-md transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-opacity-50"
                      aria-label="Generate mock trial arguments"
                  >
                      {isGenerating ? (
                          <div className="flex items-center justify-center">
                              <LoadingSpinner />
                              <span className="ml-2">Generating Arguments...</span>
                          </div>
                      ) : (
                          "Generate Arguments"
                      )}
                  </button>
                  <p className="text-xs text-slate-600 mt-2 text-center">
                    {userQuota.remaining} / {userQuota.max} generations remaining today
                  </p>
                </div>
                <button
                    onClick={handleReset}
                    disabled={isGenerating}
                    className="w-full sm:w-auto bg-slate-500 hover:bg-slate-600 disabled:bg-slate-300 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-opacity-50"
                >
                    Start New Case / Reset
                </button>
            </div>
            {/* Simulation limit display removed */}
        </div>


        {generationError && (
          <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
            <p className="text-sm text-red-700 font-medium">Error:</p>
            <p className="text-sm text-red-600">{generationError}</p>
          </div>
        )}

        {generatedArguments && (
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-semibold text-slate-700 mb-4">3. Generated Arguments & Analysis</h2>
            <ResultsDisplay argumentsText={generatedArguments} />
          </div>
        )}
         {modelLoading && (
             <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                <p className="text-sm text-blue-700 font-medium">Loading AI Model...</p>
                <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
                  <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: `${modelProgress}%` }}></div>
                </div>
                <p className="text-xs text-blue-600 mt-1">{modelProgress}% - Downloading language model (~2.2GB)</p>
            </div>
        )}
      </main>
      <Footer />
      {showSupportModal && currentUser && (
        <SupportModal
            isOpen={showSupportModal}
            onClose={() => setShowSupportModal(false)}
            modalType={ModalType.HELP} // Now always HELP
            userEmail={currentUser.email || ''}
            userName={currentUser.name}
            supportEmail={SUPPORT_EMAIL}
        />
      )}
    </div>
  );
};

// A simple Info icon component
const InformationCircleIcon = (): React.ReactElement => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-slate-400 hover:text-sky-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
    </svg>
);


export default App;
