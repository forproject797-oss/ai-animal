
export interface AnimalInfo {
  commonName: string;
  scientificName: string;
  habitat: string;
  diet: string;
  lifespan: string;
  conservationStatus: string;
  funFact: string;
  confidence: 'High' | 'Medium' | 'Low';
}

export interface RecognitionResult {
  animal?: AnimalInfo;
  error?: string;
}
