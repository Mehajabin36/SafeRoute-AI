export interface RouteAnalysis {
  bestRoute: {
    name: string;
    distance: string;
    duration: string;
    description: string;
  };
  trafficStatus: {
    level: 'Low' | 'Medium' | 'High';
    prediction: string;
    delayMinutes: number;
  };
  safetyScore: {
    score: number; // 1-10
    factors: string[];
    riskLevel: 'Low' | 'Medium' | 'High';
  };
  travelAdvisory?: {
    type: 'Traffic' | 'Weather' | 'Safety' | 'General';
    severity: 'Low' | 'Medium' | 'High' | 'Critical';
    message: string;
  };
  aiExplanation: string;
  safetyTips: string[];
  incidents?: {
    type: string;
    location: string;
    severity: 'Low' | 'Medium' | 'High';
    time: string;
  }[];
  sustainability: {
    carbonSavings: string;
    greenPoints: number;
    optimizationInsight: string;
  };
}

export interface RouteInput {
  source: string;
  destination: string;
  time: string;
  routeType?: 'Highway' | 'Urban' | 'Auto';
  trafficLevel?: 'Low' | 'Medium' | 'High' | 'Auto';
}
