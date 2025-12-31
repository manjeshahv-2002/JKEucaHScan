import { GoogleGenAI, Type } from "@google/genai";
import { DiagnosticResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const EUCALYPTUS_EXPERT_MANUAL = `
I. PATHOLOGY (Diseases):
1. FOLIAR:
   - Cryptosporiopsis (C. eucalypti): Circular spots 1-2cm; irregular lesions; terminal shoot dieback.
   - Cylindrocladium (C. reteaudii): Grey water-soaked spots; white spores on leaf bottoms.
   - Mycosphaerella: Leaf blotch; black dots in lesions.
   - Phaeophleospora destructans: Severe defoliation; oil-appearing borders.
   - Kirramyces epicoccoides: Reddish/burgundy hue on leaves.
   - Quambalaria pitereka: White powder appearance on young shoots.
   - Eucalyptus Rust (Puccinia psidii): Egg-yellow spores; stem distortion.

2. STEM/CANKER:
   - Chrysoporthe cubensis: Large basal cankers; deep red bark; heavy sap flow.
   - Coniothyrium zuluense: "Measle-like" spots on green stems.
   - Pink Disease (E. salmonicolor): White 'cobweb' or pink/orange crust.
   - Bacterial Wilt (R. solanacearum): Leaf drop, vascular staining, bacterial ooze.

II. NUTRITION (Deficiencies):
- Nitrogen (N): Uniform yellowing of OLD leaves.
- Phosphorus (P): Purple blotches on mature leaves.
- Potassium (K): Scorching of margins/tips.
- Calcium (Ca): Young leaves sickle-shaped; bud death.
- Magnesium (Mg): Green "tongues" along veins; yellow margins.
- Sulfur (S): Uniform yellowing of YOUNG leaves.
- Iron (Fe): Young leaves bright yellow with green veins.
- Copper (Cu): Weeping/twisted branches; poor trunk strength.
- Zinc (Zn): "Little leaf" syndrome; bunched small leaves.
- Boron (B): Terminal bud dieback; brittle leaves; corky tissue.
`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    conditionName: { type: Type.STRING },
    type: { type: Type.STRING, enum: ["Disease", "Deficiency", "Pest", "Healthy", "Other"] },
    severity: { type: Type.STRING, enum: ["Low", "Moderate", "High", "Critical"] },
    confidence: { type: Type.NUMBER },
    description: { type: Type.STRING },
    symptoms: { type: Type.ARRAY, items: { type: Type.STRING } },
    causes: { type: Type.ARRAY, items: { type: Type.STRING } },
    immediateActions: { type: Type.ARRAY, items: { type: Type.STRING } },
    longTermManagement: { type: Type.ARRAY, items: { type: Type.STRING } },
    preventionTips: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ["conditionName", "type", "severity", "description", "symptoms", "immediateActions"],
};

export async function analyzeEucalyptusImage(base64Image: string): Promise<DiagnosticResult> {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    You are JK EucaScan AI expert.
    
    1. Check if the image is a Eucalyptus tree (leaf, bark, stem).
    2. If NOT Eucalyptus: set type to 'Other', conditionName to 'Non-Eucalyptus', and explain what it is in description.
    3. If Eucalyptus: Identify disease or deficiency based on the manual:
    ${EUCALYPTUS_EXPERT_MANUAL}
    
    Output MUST be valid JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          { text: "Identify if this is a Eucalyptus specimen and diagnose it." },
          { inlineData: { mimeType: "image/jpeg", data: base64Image.split(',')[1] } }
        ]
      },
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
      }
    });

    const text = response.text || "{}";
    return JSON.parse(text) as DiagnosticResult;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Unable to analyze image. Please try again.");
  }
}