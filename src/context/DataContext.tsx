import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  subscribeToStandards,
  subscribeToExecutions,
  subscribeToEvaluations,
  subscribeToControls,
  subscribeToImprovements,
  addStandardToFirestore,
  updateExecutionInFirestore,
  updateEvaluationInFirestore,
  updateControlInFirestore,
  updateImprovementInFirestore
} from '../services/dataService';

// I need to define the interfaces here or import them. 
// Since dataService imports from DataContext, I have a circular dependency if I import from DataContext.
// Best to move types to a separate file or keep them in DataContext and have dataService import from DataContextTypes?
// But dataService was created importing from DataContext.
// Let's see dataService imports:
// import { Standard, Execution, Evaluation, Control, Improvement } from "../context/DataContext";
// This means DataContext MUST export them.

export interface Standard {
  id: string;
  category: 'Pendidikan' | 'Penelitian' | 'Pengabdian' | 'Lainnya';
  code: string;
  title: string;
  target: string;
}

export interface Execution {
  standardId: string;
  status: 'Belum Dilaksanakan' | 'Sedang Dilaksanakan' | 'Selesai';
  evidenceLink: string;
  implementationDate: string;
}

export interface Evaluation {
  standardId: string;
  score: number; // 0-4
  evaluatorNotes: string;
  evaluationDate: string;
}

export interface Control {
  standardId: string;
  findingType: 'KTS Mayor' | 'KTS Minor' | 'Observasi' | 'Sesuai';
  findingDescription: string;
  auditDate: string;
}

export interface Improvement {
  standardId: string;
  actionPlan: string;
  targetDate: string;
  responsiblePerson: string;
}

interface DataContextType {
  standards: Standard[];
  executions: Record<string, Execution>;
  evaluations: Record<string, Evaluation>;
  controls: Record<string, Control>;
  improvements: Record<string, Improvement>;
  
  addStandard: (std: Omit<Standard, 'id'>) => void;
  updateExecution: (exec: Execution) => void;
  updateEvaluation: (evalData: Evaluation) => void;
  updateControl: (ctrl: Control) => void;
  updateImprovement: (imp: Improvement) => void;
  
  getStats: () => { total: number, executed: number, evaluated: number, controlled: number, improved: number };
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [standards, setStandards] = useState<Standard[]>([]);
  const [executions, setExecutions] = useState<Record<string, Execution>>({});
  const [evaluations, setEvaluations] = useState<Record<string, Evaluation>>({});
  const [controls, setControls] = useState<Record<string, Control>>({});
  const [improvements, setImprovements] = useState<Record<string, Improvement>>({});

  // Subscribe to Real-time Data
  useEffect(() => {
    const unsubStandards = subscribeToStandards(setStandards);
    const unsubExecutions = subscribeToExecutions(setExecutions);
    const unsubEvaluations = subscribeToEvaluations(setEvaluations);
    const unsubControls = subscribeToControls(setControls);
    const unsubImprovements = subscribeToImprovements(setImprovements);

    return () => {
      unsubStandards();
      unsubExecutions();
      unsubEvaluations();
      unsubControls();
      unsubImprovements();
    };
  }, []);

  const addStandard = (std: Omit<Standard, 'id'>) => {
    addStandardToFirestore(std);
  };

  const updateExecution = (exec: Execution) => {
    updateExecutionInFirestore(exec);
  };

  const updateEvaluation = (evalData: Evaluation) => {
    updateEvaluationInFirestore(evalData);
  };

  const updateControl = (ctrl: Control) => {
    updateControlInFirestore(ctrl);
  };

  const updateImprovement = (imp: Improvement) => {
    updateImprovementInFirestore(imp);
  };

  const getStats = () => {
    return {
      total: standards.length,
      executed: Object.values(executions).filter(e => e.status === 'Selesai').length,
      evaluated: Object.keys(evaluations).length,
      controlled: Object.keys(controls).length,
      improved: Object.keys(improvements).length
    };
  };

  return (
    <DataContext.Provider value={{
      standards,
      executions,
      evaluations,
      controls,
      improvements,
      addStandard,
      updateExecution,
      updateEvaluation,
      updateControl,
      updateImprovement,
      getStats
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
