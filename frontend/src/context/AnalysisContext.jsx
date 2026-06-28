import { createContext, useState } from 'react';

export const AnalysisContext = createContext(null);

export function AnalysisProvider({ children }) {
  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  const [analysisHistory, setAnalysisHistory] = useState([]);

  return (
    <AnalysisContext.Provider value={{
      currentAnalysis,
      setCurrentAnalysis,
      analysisHistory,
      setAnalysisHistory,
    }}>
      {children}
    </AnalysisContext.Provider>
  );
}
