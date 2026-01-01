import React, { createContext, useContext, useState } from "react";

/* ---------------- TYPES ---------------- */

export type IntentType = "NEW" | "FORMALIZE";
export type BusinessNature = "SERVICES" | "TRADING" | "MANUFACTURING" | "ONLINE";
export type OwnershipType = "INDIVIDUAL" | "PARTNERS";
export type ScaleType = "SMALL" | "MEDIUM";

export interface FlowInput {
  intent?: IntentType;
  nature?: BusinessNature;
  state?: string;
  ownership?: OwnershipType;
  scale?: ScaleType;
}

export interface DecisionResult {
  structure: string;
  mandatoryNow: string[];
  mandatoryLater: string[];
  documents: string[];
  schemes: string[];
}

/* ---------------- CONTEXT TYPE ---------------- */

interface FlowContextType {
  input: FlowInput;
  decision?: DecisionResult;

  setIntent: (value: IntentType) => void;
  setNature: (value: BusinessNature) => void;
  setState: (value: string) => void;
  setOwnership: (value: OwnershipType) => void;
  setScale: (value: ScaleType) => void;

  setDecision: (result: DecisionResult) => void;
  resetFlow: () => void;
}

/* ---------------- CONTEXT ---------------- */

const FlowContext = createContext<FlowContextType | undefined>(undefined);

/* ---------------- PROVIDER ---------------- */

export const FlowProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [input, setInput] = useState<FlowInput>({});
  const [decision, setDecisionState] = useState<DecisionResult | undefined>();

  // ---- setters ----
  const setIntent = (value: IntentType) =>
    setInput((prev) => ({ ...prev, intent: value }));

  const setNature = (value: BusinessNature) =>
    setInput((prev) => ({ ...prev, nature: value }));

  const setStateValue = (value: string) =>
    setInput((prev) => ({ ...prev, state: value }));

  const setOwnership = (value: OwnershipType) =>
    setInput((prev) => ({ ...prev, ownership: value }));

  const setScale = (value: ScaleType) =>
    setInput((prev) => ({ ...prev, scale: value }));

  const setDecision = (result: DecisionResult) => {
    setDecisionState(result);
  };

  const resetFlow = () => {
    setInput({});
    setDecisionState(undefined);
  };

  return (
    <FlowContext.Provider
      value={{
        input,
        decision,
        setIntent,
        setNature,
        setState: setStateValue,
        setOwnership,
        setScale,
        setDecision,
        resetFlow,
      }}
    >
      {children}
    </FlowContext.Provider>
  );
};

/* ---------------- HOOK ---------------- */

export const useFlow = () => {
  const context = useContext(FlowContext);
  if (!context) {
    throw new Error("useFlow must be used within FlowProvider");
  }
  return context;
};
