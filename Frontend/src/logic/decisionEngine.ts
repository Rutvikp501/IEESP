import type { FlowInput, DecisionResult } from "../store/flowContext";

export function runDecisionEngine(input: FlowInput): DecisionResult {
  // ---- Business Structure ----
  let structure = "Sole Proprietorship";

  if (input.ownership === "PARTNERS") {
    structure = "Partnership / LLP";
  }

  if (
    (input.nature === "MANUFACTURING" || input.nature === "ONLINE") &&
    input.scale === "MEDIUM"
  ) {
    structure = "Private Limited Company";
  }

  // ---- Registrations ----
  const mandatoryNow: string[] = ["PAN", "Business Bank Account"];
  const mandatoryLater: string[] = [];

  if (structure === "Sole Proprietorship") {
    mandatoryNow.push("Shop & Establishment Registration");
    mandatoryLater.push("GST (if applicable)");
  }

  if (structure === "Partnership / LLP") {
    mandatoryNow.push("Partnership Deed / LLP Registration");
    mandatoryLater.push("GST (if applicable)");
  }

  if (structure === "Private Limited Company") {
    mandatoryNow.push("Company Incorporation");
    mandatoryLater.push("GST (if applicable)");
  }

  // ---- Documents ----
  const documents = [
    "PAN Card",
    "Aadhaar Card",
    "Address Proof",
    "Bank Account Proof",
  ];

  // ---- Schemes (basic MVP logic) ----
  const schemes: string[] = [];

  if (input.intent === "NEW") {
    schemes.push("Startup India Recognition");
  }

  if (input.scale === "SMALL") {
    schemes.push("MSME (Udyam) Benefits", "MUDRA Loan Scheme");
  }

  return {
    structure,
    mandatoryNow,
    mandatoryLater,
    documents,
    schemes,
  };
}
