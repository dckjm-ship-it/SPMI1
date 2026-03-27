import { db } from "../firebase";
import { 
  collection, doc, setDoc, onSnapshot, 
  query, where, deleteDoc 
} from "firebase/firestore";
import { Standard, Execution, Evaluation, Control, Improvement } from "../context/DataContext";

// Standards
export const subscribeToStandards = (callback: (data: Standard[]) => void) => {
  const q = query(collection(db, "standards"));
  return onSnapshot(q, (snapshot) => {
    const standards = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Standard));
    callback(standards);
  });
};

export const addStandardToFirestore = async (std: Omit<Standard, 'id'>) => {
  const newRef = doc(collection(db, "standards"));
  await setDoc(newRef, { ...std, id: newRef.id });
};

// Executions (One per standard)
export const subscribeToExecutions = (callback: (data: Record<string, Execution>) => void) => {
  return onSnapshot(collection(db, "executions"), (snapshot) => {
    const data: Record<string, Execution> = {};
    snapshot.forEach(doc => {
      data[doc.id] = doc.data() as Execution;
    });
    callback(data);
  });
};

export const updateExecutionInFirestore = async (exec: Execution) => {
  await setDoc(doc(db, "executions", exec.standardId), exec);
};

// Evaluations
export const subscribeToEvaluations = (callback: (data: Record<string, Evaluation>) => void) => {
  return onSnapshot(collection(db, "evaluations"), (snapshot) => {
    const data: Record<string, Evaluation> = {};
    snapshot.forEach(doc => {
      data[doc.id] = doc.data() as Evaluation;
    });
    callback(data);
  });
};

export const updateEvaluationInFirestore = async (evalData: Evaluation) => {
  await setDoc(doc(db, "evaluations", evalData.standardId), evalData);
};

// Controls
export const subscribeToControls = (callback: (data: Record<string, Control>) => void) => {
  return onSnapshot(collection(db, "controls"), (snapshot) => {
    const data: Record<string, Control> = {};
    snapshot.forEach(doc => {
      data[doc.id] = doc.data() as Control;
    });
    callback(data);
  });
};

export const updateControlInFirestore = async (ctrl: Control) => {
  await setDoc(doc(db, "controls", ctrl.standardId), ctrl);
};

// Improvements
export const subscribeToImprovements = (callback: (data: Record<string, Improvement>) => void) => {
  return onSnapshot(collection(db, "improvements"), (snapshot) => {
    const data: Record<string, Improvement> = {};
    snapshot.forEach(doc => {
      data[doc.id] = doc.data() as Improvement;
    });
    callback(data);
  });
};

export const updateImprovementInFirestore = async (imp: Improvement) => {
  await setDoc(doc(db, "improvements", imp.standardId), imp);
};
