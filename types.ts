
export interface DiagnosticResult {
  conditionName: string;
  type: 'Disease' | 'Deficiency' | 'Pest' | 'Healthy' | 'Other';
  severity: 'Low' | 'Moderate' | 'High' | 'Critical';
  confidence: number;
  description: string;
  symptoms: string[];
  causes: string[];
  immediateActions: string[];
  longTermManagement: string[];
  preventionTips: string[];
  referencedDocs?: string[];
}

export interface ReferenceDocument {
  id: string;
  name: string;
  base64: string;
  mimeType: string;
}

export interface AnalysisState {
  image: string | null;
  loading: boolean;
  error: string | null;
  result: DiagnosticResult | null;
}